import { createFormHook, createFormHookContexts } from "@tanstack/react-form";
import TextField from "@/components/form/text-field";
import NumberField from "@/components/form/number-field";
import SelectField from "@/components/form/select-field";
import TextareaField from "@/components/form/textarea-field";

export const { fieldContext, formContext, useFieldContext, useFormContext } =
  createFormHookContexts();

export const { useAppForm } = createFormHook({
  fieldComponents: {
    TextField,
    NumberField,
    SelectField,
    TextareaField,
  },
  formComponents: {},
  fieldContext,
  formContext,
});
