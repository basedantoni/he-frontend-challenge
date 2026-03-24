import { useAppForm } from "@/lib/form";
import { useCreateConfiguration } from "@/lib/mutations";
import type { AssetConfiguration, HttpValidationError } from "@/lib/api.types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

const PRIORITY_OPTIONS = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "critical", label: "Critical" },
];

const MAINTENANCE_OPTIONS = [
  { value: "scheduled", label: "Scheduled" },
  { value: "predictive", label: "Predictive" },
  { value: "reactive", label: "Reactive" },
];

const OPERATING_OPTIONS = [
  { value: "continuous", label: "Continuous" },
  { value: "intermittent", label: "Intermittent" },
  { value: "on_demand", label: "On Demand" },
];

interface AssetConfigFormProps {
  assetId: string;
  defaultValues?: AssetConfiguration;
  onSuccess?: () => void;
}

export default function AssetConfigForm({ assetId, defaultValues, onSuccess }: AssetConfigFormProps) {
  const mutation = useCreateConfiguration();

  const form = useAppForm({
    defaultValues: defaultValues ?? {
      asset_id: assetId,
      name: "",
      priority: "medium",
      maintenance_mode: "scheduled",
      operating_mode: "continuous",
      maintenance_interval_days: 30,
      max_runtime_hours: 1000,
      warning_threshold_percent: 80,
      max_temperature_celsius: 100.0,
      max_pressure_psi: 500.0,
      efficiency_target_percent: 85.0,
      power_factor: 0.9,
      load_capacity_percent: 100.0,
      alert_email: "",
      location: "",
      notes: "",
    } satisfies AssetConfiguration,
    onSubmit: async ({ value }) => {
      try {
        await mutation.mutateAsync(value);
        toast.success("Configuration created successfully");
        onSuccess?.();
      } catch (err: unknown) {
        // Map server validation errors (422) to individual form fields
        const validationErr = err as HttpValidationError;
        if (validationErr?.detail && Array.isArray(validationErr.detail)) {
          for (const fieldErr of validationErr.detail) {
            const fieldName = fieldErr.loc[fieldErr.loc.length - 1];
            if (typeof fieldName === "string") {
              form.setFieldMeta(fieldName as keyof AssetConfiguration, (prev) => ({
                ...prev,
                errorMap: {
                  ...prev.errorMap,
                  onServer: fieldErr.msg,
                },
              }));
            }
          }
        } else {
          // Non-field-level errors (network failures, "asset not found", etc.)
          const message =
            typeof err === "object" && err !== null && "detail" in err
              ? String((err as { detail: unknown }).detail)
              : "An unexpected error occurred";
          toast.error(message);
        }
      }
    },
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create Asset Configuration</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <form.AppField
            name="name"
            validators={{
              onChange: ({ value }) => {
                if (value.length < 3) return "Name must be at least 3 characters";
                if (value.length > 100) return "Name must be at most 100 characters";
                return undefined;
              },
            }}
            children={(field) => <field.TextField label="Configuration Name" />}
          />

          <form.AppField
            name="priority"
            children={(field) => (
              <field.SelectField
                label="Priority"
                options={PRIORITY_OPTIONS}
              />
            )}
          />

          <form.AppField
            name="maintenance_mode"
            children={(field) => (
              <field.SelectField
                label="Maintenance Mode"
                options={MAINTENANCE_OPTIONS}
              />
            )}
          />

          <form.AppField
            name="operating_mode"
            children={(field) => (
              <field.SelectField
                label="Operating Mode"
                options={OPERATING_OPTIONS}
              />
            )}
          />

          <form.AppField
            name="maintenance_interval_days"
            validators={{
              onChange: ({ value }) => {
                if (value < 1 || value > 365) return "Must be between 1 and 365";
                return undefined;
              },
            }}
            children={(field) => <field.NumberField label="Maintenance Interval (days)" />}
          />

          <form.AppField
            name="max_runtime_hours"
            validators={{
              onChange: ({ value }) => {
                if (value < 1 || value > 100000) return "Must be between 1 and 100,000";
                return undefined;
              },
            }}
            children={(field) => <field.NumberField label="Max Runtime (hours)" />}
          />

          <form.AppField
            name="warning_threshold_percent"
            validators={{
              onChange: ({ value }) => {
                if (value < 0 || value > 100) return "Must be between 0 and 100";
                return undefined;
              },
            }}
            children={(field) => <field.NumberField label="Warning Threshold (%)" />}
          />

          <form.AppField
            name="max_temperature_celsius"
            validators={{
              onChange: ({ value }) => {
                if (value < -50 || value > 200) return "Must be between -50 and 200";
                return undefined;
              },
            }}
            children={(field) => <field.NumberField label="Max Temperature (°C)" />}
          />

          <form.AppField
            name="max_pressure_psi"
            validators={{
              onChange: ({ value }) => {
                if (value < 0 || value > 10000) return "Must be between 0 and 10,000";
                return undefined;
              },
            }}
            children={(field) => <field.NumberField label="Max Pressure (PSI)" />}
          />

          <form.AppField
            name="efficiency_target_percent"
            validators={{
              onChange: ({ value }) => {
                if (value < 0 || value > 100) return "Must be between 0 and 100";
                return undefined;
              },
            }}
            children={(field) => <field.NumberField label="Efficiency Target (%)" />}
          />

          <form.AppField
            name="power_factor"
            validators={{
              onChange: ({ value }) => {
                if (value < -1 || value > 1) return "Must be between -1.0 and 1.0";
                if (value === 0) return "Power factor cannot be zero";
                return undefined;
              },
            }}
            children={(field) => <field.NumberField label="Power Factor" />}
          />

          <form.AppField
            name="load_capacity_percent"
            validators={{
              onChange: ({ value }) => {
                if (value < 0 || value > 150) return "Must be between 0 and 150";
                return undefined;
              },
            }}
            children={(field) => <field.NumberField label="Load Capacity (%)" />}
          />

          <form.AppField
            name="alert_email"
            validators={{
              onChange: ({ value }) => {
                if (!value.includes("@")) return "Must be a valid email address";
                return undefined;
              },
            }}
            children={(field) => <field.TextField label="Alert Email" />}
          />

          <form.AppField
            name="location"
            validators={{
              onChange: ({ value }) => {
                if (value.length < 1) return "Location is required";
                if (value.length > 200) return "Location must be at most 200 characters";
                return undefined;
              },
            }}
            children={(field) => <field.TextField label="Location" />}
          />

          <div className="md:col-span-2">
            <form.AppField
              name="notes"
              validators={{
                onChange: ({ value }) => {
                  if (value && value.length > 500)
                    return "Notes must be at most 500 characters";
                  return undefined;
                },
              }}
              children={(field) => <field.TextareaField label="Notes (optional)" />}
            />
          </div>

          <div className="md:col-span-2 flex justify-end gap-3">
            <form.Subscribe selector={(s) => s.isSubmitting}>
              {(isSubmitting) => (
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Creating..." : "Create Configuration"}
                </Button>
              )}
            </form.Subscribe>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
