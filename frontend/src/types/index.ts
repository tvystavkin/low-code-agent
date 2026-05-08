// ---- Binding types ----

export type TBindingValue = {
  type: "value";
  value: unknown;
};

export type TBindingData = {
  type: "data";
  dataField: string;
  process?: string[];
};

export type TBindingCallData = {
  type: "callData";
  paramName: string;
  actionCode: string;
};

export type TBindingActionRequestUrlParams = Record<string, string>;
export type TRequestParams = Record<string, TBindingValue | TBindingData | TBindingState>;

export type TBindingAction = {
  type: "action";
  code: string;
  requestBodyParams?: TRequestParams;
  requestUrlParams?: TBindingActionRequestUrlParams;
  callParamsType?: "arguments" | "bindedData" | "value";
  params?: Record<string, unknown>;
  bindedDataKeys?: string[];
};

export type TBindingSignal = {
  type: "signal";
  code: string;
  operation: "get" | "set";
  value?: string | number | boolean | null;
};

export type TBindingActionSignal = {
  type: "actionSignal";
  actionCode: string;
  operation: "get" | "set";
  param: string;
  value?: string | number | boolean | null;
};

export type TRuleData = {
  kind: "data";
  dataField: string;
  operator:
    | "eq" | "neq" | "gt" | "gte" | "lt" | "lte"
    | "in" | "nin" | "like" | "nlike"
    | "null" | "nnull" | "empty" | "nempty";
  value?: string | number | boolean | string[] | number[] | boolean[];
};

export type TRulePermission = {
  kind: "permission";
  permission: string;
};

export type TRule = TRuleData | TRulePermission;

export type TBindingRule = {
  type: "rule";
  rules: TRule[];
};

export type TBindingLayout = {
  type: "layout";
  kind: "cardList" | "table";
  layoutCode?: string;
};

export type TBindingState = {
  type: "state";
  code: string;
  stateParam: string;
  stateParamProperty?: string;
};

export type TBindingComponent = {
  type: "component";
  kind: string;
  bindings: TBindings;
  [key: string]: unknown;
};

export type TBinding =
  | TBindingValue
  | TBindingData
  | TBindingComponent
  | TBindingAction
  | TBindingSignal
  | TBindingActionSignal
  | TBindingRule
  | TBindingLayout
  | TBindingCallData
  | TBindingState;

export type TBindings = Record<string, TBinding>;

// ---- API Schema ----

export type TApiSchemaType = "string" | "number" | "boolean" | "null" | "object" | "array";

export interface TApiSchemaDefinition {
  type: TApiSchemaType;
  value: unknown;
}

// ---- Source ----

export type TLowCodeSourceApiEndpoints = {
  code: string;
  name?: string;
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  url: string;
  params?: Record<string, unknown>;
  data?: Record<string, unknown>;
};

export type TLowCodeSourceInfo = {
  code: string;
  endpointCode?: string;
};

export type TLowCodeSource = {
  type: "api" | "static";
  id?: string;
  code: string;
  name?: string;
  description?: string;
  url: string;
  endpoints: TLowCodeSourceApiEndpoints[];
};

// ---- Actions ----

export type TLowCodeActionAsync = {
  code: string;
  name: string;
  type: "async";
  source: TLowCodeSourceInfo;
  onSuccess?: TBinding[];
  onError?: TBinding[];
};

export type TLowCodeActionComponent = {
  code: string;
  name: string;
  type: "component";
  kind: "modal" | "drawer";
  bindings: TBindings;
};

export type TLowCodeActionNotification = {
  code: string;
  name: string;
  type: "notification";
  bindings: TBindings;
};

export type TLowCodeActionRefreshQuery = {
  code: string;
  name: string;
  type: "refreshQuery";
  queryName: string;
};

export type TLowCodeAction =
  | TLowCodeActionAsync
  | TLowCodeActionComponent
  | TLowCodeActionNotification
  | TLowCodeActionRefreshQuery;

// ---- Layouts ----

export type TLayoutPaginationSetting = {
  limit: number;
  skipParam: string;
  totalParamPath: string;
  itemsDataField: string;
};

export type TLayoutSearchFilter = {
  searchApiParam: string;
  minSearchLength?: number;
  placeholder?: string;
};

export type TFilterOption = {
  value: string;
  label: string;
};

export type TLayoutBaseFilter = {
  name: string;
  label: string;
  icon?: string;
  type: "toggle" | "select" | "multiselect";
  options?: TFilterOption[];
  placeholder?: string;
  disabled?: boolean;
  tooltipContent?: string;
};

export type TLayoutFilters = {
  search?: TLayoutSearchFilter;
  filtersPanel?: { items: TLayoutBaseFilter[] };
};

export type TTableColumn = {
  title: string;
  key: string;
  dataIndex: string;
};

export interface ICardsListLayout {
  type: "layout";
  kind: "cardList";
  code: string;
  source: TLowCodeSourceInfo;
  paginationSettings: TLayoutPaginationSetting;
  requestData?: Record<string, unknown>;
  bindings: TBindings;
  noItemsTitle?: string;
  noItemsDescription?: string;
  filters?: TLayoutFilters;
  [key: string]: unknown;
}

export interface ITableLayout {
  type: "layout";
  kind: "table";
  code: string;
  source: TLowCodeSourceInfo;
  columns: TTableColumn[];
  paginationSettings: TLayoutPaginationSetting;
  requestData?: Record<string, unknown>;
  bindings: TBindings;
  noItemsTitle?: string;
  noItemsDescription?: string;
  filters?: TLayoutFilters;
  bordered?: boolean;
  hoverable?: boolean;
  stripe?: boolean;
  height?: string;
  [key: string]: unknown;
}

export type TLowCodeLayout = ICardsListLayout | ITableLayout;

// ---- Pages ----

export type TLowCodeButtonConfig = {
  type: "component";
  kind: "Button";
  bindings: TBindings;
};

export type TLowCodePage = {
  type: "page";
  code: string;
  name: string;
  route?: string;
  source?: TLowCodeSourceInfo;
  bindings?: {
    actionsContent?: {
      type: "value";
      value: TLowCodeButtonConfig[];
    };
    title?: TBindingValue;
    children?: TBindingLayout;
    [key: string]: TBinding | undefined;
  };
};

// ---- Root Config ----

export type TLowCodeConfig = {
  sources: TLowCodeSource[];
  actions: TLowCodeAction[];
  layouts: TLowCodeLayout[];
  pages: TLowCodePage[];
};

// ---- Chat types ----

export type ResponseType = "config" | "question" | "recommendation" | "text";

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  configJson?: string | null;
  responseType?: ResponseType;
};

export type ChatResponse = {
  message: string;
  config_json: string | null;
  response_type: ResponseType;
};
