import { z } from "zod";

// ---- Binding schemas ----

const bindingValueSchema = z.object({
  type: z.literal("value"),
  value: z.unknown(),
});

const bindingDataSchema = z.object({
  type: z.literal("data"),
  dataField: z.string(),
  process: z.array(z.string()).optional(),
});

const bindingCallDataSchema = z.object({
  type: z.literal("callData"),
  paramName: z.string(),
  actionCode: z.string(),
});

const bindingStateSchema = z.object({
  type: z.literal("state"),
  code: z.string(),
  stateParam: z.string(),
  stateParamProperty: z.string().optional(),
});

const bindingActionSchema = z.object({
  type: z.literal("action"),
  code: z.string(),
  requestBodyParams: z.record(z.string(), z.any()).optional(),
  requestUrlParams: z.record(z.string(), z.string()).optional(),
  callParamsType: z.enum(["arguments", "bindedData", "value"]).optional(),
  params: z.record(z.string(), z.any()).optional(),
  bindedDataKeys: z.array(z.string()).optional(),
});

const bindingSignalSchema = z.object({
  type: z.literal("signal"),
  code: z.string(),
  operation: z.enum(["get", "set"]),
  value: z.union([z.string(), z.number(), z.boolean(), z.null()]).optional(),
});

const bindingActionSignalSchema = z.object({
  type: z.literal("actionSignal"),
  actionCode: z.string(),
  operation: z.enum(["get", "set"]),
  param: z.string(),
  value: z.union([z.string(), z.number(), z.boolean(), z.null()]).optional(),
});

const ruleDataSchema = z.object({
  kind: z.literal("data"),
  dataField: z.string(),
  operator: z.enum([
    "eq", "neq", "gt", "gte", "lt", "lte",
    "in", "nin", "like", "nlike",
    "null", "nnull", "empty", "nempty",
  ]),
  value: z.union([
    z.string(), z.number(), z.boolean(),
    z.array(z.string()), z.array(z.number()), z.array(z.boolean()),
  ]).optional(),
});

const rulePermissionSchema = z.object({
  kind: z.literal("permission"),
  permission: z.string(),
});

const ruleSchema = z.discriminatedUnion("kind", [ruleDataSchema, rulePermissionSchema]);

const bindingRuleSchema = z.object({
  type: z.literal("rule"),
  rules: z.array(ruleSchema),
});

const bindingLayoutSchema = z.object({
  type: z.literal("layout"),
  kind: z.enum(["cardList", "table"]),
  layoutCode: z.string().optional(),
});

// Component binding is recursive (bindings contain bindings),
// so we use z.lazy for the bindings field
const bindingComponentSchema: z.ZodType = z.object({
  type: z.literal("component"),
  kind: z.string(),
  bindings: z.lazy(() => bindingsSchema),
}).passthrough();

const bindingSchema = z.discriminatedUnion("type", [
  bindingValueSchema,
  bindingDataSchema,
  bindingCallDataSchema,
  bindingStateSchema,
  bindingActionSchema,
  bindingSignalSchema,
  bindingActionSignalSchema,
  bindingRuleSchema,
  bindingLayoutSchema,
  // component handled separately because it's recursive
]).or(bindingComponentSchema);

const bindingsSchema: z.ZodType = z.record(z.string(), bindingSchema);

// ---- Source schemas ----

const sourceEndpointSchema = z.object({
  code: z.string(),
  name: z.string().optional(),
  method: z.enum(["GET", "POST", "PUT", "DELETE", "PATCH"]),
  url: z.string(),
  params: z.record(z.string(), z.any()).optional(),
  data: z.record(z.string(), z.any()).optional(),
});

const sourceInfoSchema = z.object({
  code: z.string(),
  endpointCode: z.string().optional(),
});

const sourceSchema = z.object({
  type: z.enum(["api", "static"]),
  id: z.string().optional(),
  code: z.string(),
  name: z.string().optional(),
  description: z.string().optional(),
  url: z.string(),
  endpoints: z.array(sourceEndpointSchema),
});

// ---- Action schemas ----

const actionAsyncSchema = z.object({
  code: z.string(),
  name: z.string(),
  type: z.literal("async"),
  source: sourceInfoSchema,
  onSuccess: z.array(bindingSchema).optional(),
  onError: z.array(bindingSchema).optional(),
});

const actionComponentSchema = z.object({
  code: z.string(),
  name: z.string(),
  type: z.literal("component"),
  kind: z.enum(["modal", "drawer"]),
  bindings: bindingsSchema,
});

const actionNotificationSchema = z.object({
  code: z.string(),
  name: z.string(),
  type: z.literal("notification"),
  bindings: bindingsSchema,
});

const actionRefreshQuerySchema = z.object({
  code: z.string(),
  name: z.string(),
  type: z.literal("refreshQuery"),
  queryName: z.string(),
});

const actionSchema = z.discriminatedUnion("type", [
  actionAsyncSchema,
  actionComponentSchema,
  actionNotificationSchema,
  actionRefreshQuerySchema,
]);

// ---- Layout schemas ----

const paginationSettingsSchema = z.object({
  limit: z.number(),
  skipParam: z.string(),
  totalParamPath: z.string(),
  itemsDataField: z.string(),
});

const filterOptionSchema = z.object({
  value: z.string(),
  label: z.string(),
});

const searchFilterSchema = z.object({
  searchApiParam: z.string(),
  minSearchLength: z.number().optional(),
  placeholder: z.string().optional(),
});

const baseFilterSchema = z.object({
  name: z.string(),
  label: z.string(),
  icon: z.string().optional(),
  type: z.enum(["toggle", "select", "multiselect"]),
  options: z.array(filterOptionSchema).optional(),
  placeholder: z.string().optional(),
  disabled: z.boolean().optional(),
  tooltipContent: z.string().optional(),
});

const filtersSchema = z.object({
  search: searchFilterSchema.optional(),
  filtersPanel: z.object({ items: z.array(baseFilterSchema) }).optional(),
}).optional();

const tableColumnSchema = z.object({
  title: z.string(),
  key: z.string(),
  dataIndex: z.string(),
});

const cardListLayoutSchema = z.object({
  type: z.literal("layout"),
  kind: z.literal("cardList"),
  code: z.string(),
  source: sourceInfoSchema,
  paginationSettings: paginationSettingsSchema,
  requestData: z.record(z.string(), z.any()).optional(),
  bindings: bindingsSchema,
  noItemsTitle: z.string().optional(),
  noItemsDescription: z.string().optional(),
  filters: filtersSchema,
}).passthrough();

const tableLayoutSchema = z.object({
  type: z.literal("layout"),
  kind: z.literal("table"),
  code: z.string(),
  source: sourceInfoSchema,
  columns: z.array(tableColumnSchema),
  paginationSettings: paginationSettingsSchema,
  requestData: z.record(z.string(), z.any()).optional(),
  bindings: bindingsSchema,
  noItemsTitle: z.string().optional(),
  noItemsDescription: z.string().optional(),
  filters: filtersSchema,
  bordered: z.boolean().optional(),
  hoverable: z.boolean().optional(),
  stripe: z.boolean().optional(),
  height: z.string().optional(),
}).passthrough();

const layoutSchema = z.discriminatedUnion("kind", [
  cardListLayoutSchema,
  tableLayoutSchema,
]);

// ---- Page schema ----

const pageSchema = z.object({
  type: z.literal("page"),
  code: z.string(),
  name: z.string(),
  route: z.string().optional(),
  source: sourceInfoSchema.optional(),
  bindings: z.record(z.string(), bindingSchema).optional(),
});

// ---- Root config schema ----

export const lowCodeConfigSchema = z.object({
  sources: z.array(sourceSchema),
  actions: z.array(actionSchema),
  layouts: z.array(layoutSchema),
  pages: z.array(pageSchema),
});

export type LowCodeConfigZod = z.infer<typeof lowCodeConfigSchema>;
