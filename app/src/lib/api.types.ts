// ============================================================
// Asset
// GET /api/assets  →  Asset[]
// GET /api/assets/:asset_id  →  Asset
// ============================================================

export interface Asset {
  id: string;
  name: string;
  type: string;
  location: string;
  status: string;
  last_updated: string;
}

// ============================================================
// Telemetry
// GET /api/telemetry/:asset_id  →  Telemetry
// WS  /ws/telemetry  →  TelemetryMessage
// ============================================================

export interface Telemetry {
  asset_id: string;
  timestamp: string;
  temperature: number;
  pressure: number;
  vibration: number;
  power_consumption: number;
  status: string;
}

export interface TelemetryMessage {
  type: "telemetry_update";
  timestamp: string;
  data: Telemetry[];
}

// ============================================================
// Power
// GET /api/power/:asset_id  →  PowerHistory
// ============================================================

export interface PowerDataPoint {
  timestamp: string;
  /** kW — positive = consumption, negative = generation */
  power_kw: number;
  /** 0–100 % */
  efficiency: number;
}

export interface PowerMetadata {
  status: string;
  history_period_hours: number;
  forecast_period_hours: number;
  avg_historical_power_kw: number;
  avg_forecast_power_kw: number;
  avg_efficiency_percent: number;
  peak_power_kw: number;
  min_power_kw: number;
  is_generator: boolean;
  unit: "kW";
}

export interface PowerHistory {
  asset_id: string;
  asset_name: string;
  asset_type: string;
  /** 32 points — 8 h at 15-min intervals */
  history: PowerDataPoint[];
  /** 32 points — 16 h at 30-min intervals */
  forecast: PowerDataPoint[];
  metadata: PowerMetadata;
}

// ============================================================
// Configuration
// POST   /api/configuration          body: AssetConfiguration  →  AssetConfiguration
// GET    /api/configuration/:id      →  AssetConfiguration
// GET    /api/configurations         →  ConfigurationListResponse
// DELETE /api/configuration/:id      →  DeleteConfigurationResponse
// ============================================================

export type PriorityLevel = "low" | "medium" | "high" | "critical";
export type MaintenanceMode = "scheduled" | "predictive" | "reactive";
export type OperatingMode = "continuous" | "intermittent" | "on_demand";

export interface AssetConfiguration {
  /** 1–50 chars; must match an existing asset id */
  asset_id: string;
  /** 3–100 chars */
  name: string;
  priority: PriorityLevel;
  maintenance_mode: MaintenanceMode;
  operating_mode: OperatingMode;
  /** 1–365 */
  maintenance_interval_days: number;
  /** 1–100,000 */
  max_runtime_hours: number;
  /** 0–100 */
  warning_threshold_percent: number;
  /** -50.0–200.0 °C */
  max_temperature_celsius: number;
  /** 0.0–10,000.0 PSI */
  max_pressure_psi: number;
  /** 0.0–100.0 % */
  efficiency_target_percent: number;
  /** -1.0–1.0, cannot be 0 */
  power_factor: number;
  /** 0.0–150.0 % */
  load_capacity_percent: number;
  /** auto-lowercased by the API */
  alert_email: string;
  /** 1–200 chars */
  location: string;
  /** optional, max 500 chars */
  notes?: string | null;
}

export interface ConfigurationListResponse {
  configurations: AssetConfiguration[];
  count: number;
}

export interface DeleteConfigurationResponse {
  message: string;
  deleted: AssetConfiguration;
}

// ============================================================
// Errors (FastAPI validation)
// ============================================================

export interface ValidationErrorDetail {
  loc: (string | number)[];
  msg: string;
  type: string;
}

export interface HttpValidationError {
  detail: ValidationErrorDetail[];
}

export interface ApiError {
  detail: string;
}
