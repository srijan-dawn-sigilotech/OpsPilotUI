import { TextField, InputAdornment, IconButton, InputLabel, Select, MenuItem, FormControl, type SelectChangeEvent, Box, FormHelperText, OutlinedInput } from "@mui/material";
import React from "react";
import { useController } from "react-hook-form";
import type { Control, FieldValues, RegisterOptions, Path } from "react-hook-form";
import dayjs, { Dayjs } from "dayjs";
import { DatePicker } from "@mui/x-date-pickers";

interface InputTextFieldProps {
  label: string;
  type?: string;
  value: string;
  placeholder?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  startIcon?: React.ElementType;
  endIcon?: React.ElementType;
  onEndIconClick?: () => void;
}

interface InputSelectProps{
  label:string,
  value:string,
  onChangevalue: (e: SelectChangeEvent) => void,
  menus:string[],
};

type FormInputDateProps<T extends FieldValues> = {
  control: Control<T>;
  rules?: RegisterOptions<T, Path<T>>;
  defaultLabel?: string;
  errorMsg?: string;
  label?: string;
  noColon?: boolean;
  isHidden?: boolean;
  bold?: boolean;
  disabledFn?: (id?: string) => boolean;
  id?: string;
  name?: string;
  required?: boolean;
  disabled?: boolean;
} & Omit<any, "value" | "onChange">;

type InputType = "text" | "numeric" | "int" | "tel" | "alpha" | "positivenumeric";

const errorMessage = "Please fill out this required field";

export  function InputTextField  ({
  label,
  type = "text",
  value,
  placeholder,
  onChange,
  startIcon: StartIcon,
  endIcon: EndIcon,
  onEndIconClick
}: InputTextFieldProps)  {
  return (
    <TextField
      fullWidth
      label={label}
      type={type}
      value={value}
      placeholder={placeholder}
      margin="normal"
      onChange={onChange}
      slotProps={{
        input: {
          startAdornment: StartIcon && (
            <InputAdornment position="start">
              <StartIcon color="primary" />
            </InputAdornment>
          ),
          endAdornment: EndIcon && (
            <InputAdornment position="end">
              <IconButton onClick={onEndIconClick} edge="end">
                <EndIcon color="primary" />
              </IconButton>
            </InputAdornment>
          )
        }
      }}
      sx={{
        "& input::placeholder": {
          fontSize: "13px"
        }
      }}
    />
  );
};

export function FormInput({
  id,
  defaultLabel,
  label,
  labelIcon,
  errorMsg,
  children,
  required,
  name,
  noColon,
  bold,
  ...props
}:any) {
  return (
    <Box>
      {(label || required) && (
        <InputLabel
          htmlFor={id ?? name}
          sx={{
            mb: 1,
            textWrap: "wrap",
            color: "label.default",
            fontWeight: bold ? "bold" : "normal",
          }}
        >
          {labelIcon && <span>{labelIcon}</span>} {label ?? defaultLabel}
          {!noColon && ":"}{" "}
          {required ? (
            <Box component="span" sx={{ color: "error.main" }}>
              *
            </Box>
          ) : (
            ""
          )}
        </InputLabel>
      )}
      <FormControl fullWidth sx={{ mb:2 }} {...props}>
        {children}
        <FormHelperText>{errorMsg}</FormHelperText>
      </FormControl>
    </Box>
  );
}

export function InputText({ type = "text", onChange, ...props }: any) {
  const patterns : Record<Exclude<InputType, "text">, string> = {
    numeric: "^-?[0-9]\\d*\\.?\\d*$", // Allows positive and negative numbers
    int: "^-?[0-9]\\d*$", // Allows positive and negative integers
    tel: "^\\d{0,10}$", // Allows up to 10 digits
    alpha: "^[A-Za-z ]+$", // Allows only alphabetic characters
    positivenumeric: "^[0-9]\\d*\\.?\\d*$", // Allows only positive numbers greater than 0
  };

  let onChangeFinal = (e : React.ChangeEvent<HTMLInputElement>) => {
    const changeVal = e.target.value;

    // Validate input based on type
    if (["numeric", "int", "tel", "alpha", "positivenumeric"].includes(type)) {
      if (!e.target.validity.valid && changeVal !== "" && (type === "positivenumeric" || changeVal !== "-")) {
        return; // Prevent invalid input
      }
    }

    // Additional validation for postivenumeric (must be greater than 0)
    if (type === "positivenumeric") {
      const numericValue = parseFloat(changeVal);
      if (numericValue < 0) {
        return; // Prevent values less than or equal to 0
      }
    }

    onChange?.(e); // Call the provided onChange handler
  };

  return (
    <OutlinedInput
      notched={false}
      size="small"
      {...props}
      {...(["numeric", "int", "positivenumeric"].includes(type)
        ? { type: type === "positivenumeric" ? "decimal" : "tel" }
        : { type: type })}
      inputProps={{
        pattern: (patterns as Record<string, string>)[type], // Apply the pattern based on the type
        inputMode: type === "positivenumeric" ? "decimal" : undefined, // Set inputMode for iOS
        form:{
          autoComplete: 'off'
        },
        autoComplete: 'off'
      }}
      onChange={onChangeFinal}
      disabled={props.disabled}
      autoComplete="off"
    />
  );
}

export function FormInputTextV2({
  id,
  name,
  control,
  rules,
  defaultLabel,
  label,
  required,
  errorMsg = "",
  disabledFn,
  noColon = false,
  readonly = false,
  isHidden,
  bold = false,
  ...props
}:any) {
  const fieldName = id ?? name ?? "field";

  const {
    field,
    fieldState: { invalid, error },
  } = useController({
    name: fieldName,
    control,
    rules,
  });

  if (error?.type == "required") {
    error.message = errorMessage;
  }

  let onChange = (e : React.ChangeEvent<HTMLInputElement>) => {
    field.onChange?.(e);
  };

  const isDisabled = props.disabled || (disabledFn && disabledFn(fieldName));

  if (isHidden) {
    return <></>;
  }

  return (
    <FormInput
      id={id}
      name={field.name}
      defaultLabel={defaultLabel}
      label={label}
      labelIcon={props.labelIcon}
      error={invalid}
      noColon={noColon}
      errorMsg={errorMsg || error?.message}
      required={required}
      bold={bold}
    >
      <InputText
        {...props}
        disabled={isDisabled}
        readOnly={readonly}
        value={field.value ?? ""}
        name={field.name}
        inputRef={field.ref}
        onChange={onChange}
      />
    </FormInput>
  );
}

export function FormInputSelectV2({
  id,
  name,
  control,
  rules,
  label,
  required,
  menus,
  defaultLabel,
  errorMsg = "",
  noColon = false,
  bold = false,
  isHidden,
}: any) {
  const fieldName = id ?? name ?? "field";

  const {
    field,
    fieldState: { invalid, error },
  } = useController({
    name: fieldName,
    control,
    rules,
  });

  if (error?.type === "required") {
    error.message = "Please fill out this required field";
  }

  if (isHidden) return <></>;

  return (
    <FormInput
      id={id}
      name={field.name}
      defaultLabel={defaultLabel}
      label={label}
      error={invalid}
      noColon={noColon}
      errorMsg={errorMsg || error?.message}
      required={required}
      bold={bold}
    >
      <Select
        {...field}
        fullWidth
        size="small"
        displayEmpty
        value={field.value || ""}
      >
        <MenuItem value="" disabled>
          Select {label}
        </MenuItem>

        {menus.map((item: string) => (
          <MenuItem key={item} value={item}>
            {item}
          </MenuItem>
        ))}
      </Select>
    </FormInput>
  );
}

export  function InputSelect  ({label,value,onChangevalue,menus}:InputSelectProps )  {
  return (
    <>
       <FormControl fullWidth sx={{marginTop:1}}>
                        <InputLabel id="demo-simple-select-label">{label}</InputLabel>
                        <Select
                          value={value}
                          label="Role"
                          onChange={onChangevalue}
                         sx={{
                              fontSize: "14px",
                              paddingLeft:2
                            }}
                          >
                          {menus.map((item)=>{
                              return(
                                  <MenuItem value={item}>{item}</MenuItem>
                              )
                          })}
                         
                        
                        </Select>
                    </FormControl>
    </>
  );
};

export function FormInputDate<T extends FieldValues>({
  control,
  rules,
  defaultLabel,
  errorMsg = "",
  label,
  noColon = false,
  isHidden,
  bold = false,
  disabledFn,
  ...props
}: FormInputDateProps<T>) {
  const controllerName = (props.name ?? props.id ?? "field") as any;

  const {
    field,
    fieldState: { invalid, error },
  } = useController({
    name: controllerName,
    control,
    rules,
  });

  if (error?.type === "required") {
    error.message = errorMsg;
  }

  const onChange = (value: Dayjs | null) => {
    field.onChange(value && dayjs(value).isValid() ? value : "");
  };

  const isDisabled =
    props.disabled || (disabledFn && disabledFn(props.id));

  if (isHidden) {
    return null;
  }

  return (
    <FormInput
      defaultLabel={defaultLabel}
      label={label}
      error={invalid}
      noColon={noColon}
      bold={bold}
      errorMsg={errorMsg || error?.message}
      required={props.required}
      name={field.name}
      id={props.id}
    >
      <DatePicker
        {...props}
        disabled={isDisabled}
        value={
          field.value && dayjs(field.value).isValid()
            ? dayjs(field.value)
            : null
        }
        onChange={onChange}
        name={field.name}
        inputRef={field.ref}
        slotProps={{
          textField: {
            size: "small",
            error: !!error,
          },
        }}
      />
    </FormInput>
  );
}