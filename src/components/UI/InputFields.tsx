import {
  TextField,
  InputAdornment,
  IconButton,
  InputLabel,
  Select,
  MenuItem,
  FormControl,
  type SelectChangeEvent,
  Box,
  FormHelperText,
  OutlinedInput,
  Button,
  Typography,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import PhoneIcon from '@mui/icons-material/Phone'; 
import React, { useRef } from "react";
import { useController } from "react-hook-form";
import 'react-phone-number-input/style.css'; 
// 1. Make sure CountryCode is explicitly imported from the library
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input';
import type { CountryCode } from "libphonenumber-js/core";
import type {
  Control,
  FieldValues,
  RegisterOptions,
  Path,
} from "react-hook-form";
import dayjs, { Dayjs } from "dayjs";
import { DatePicker } from "@mui/x-date-pickers";
import { styled } from "@mui/material/styles";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import CloseIcon from "@mui/icons-material/Close";
import theme from "../../theme/Theme";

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

interface InputSelectProps {
  label: string;
  value: string;
  onChangevalue: (e: SelectChangeEvent) => void;
  menus: string[];
}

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

type InputType =
  | "text"
  | "numeric"
  | "int"
  | "tel"
  | "alpha"
  | "positivenumeric";

const errorMessage = "Please fill out this required field";

export function InputTextField({
  label,
  type = "text",
  value,
  placeholder,
  onChange,
  startIcon: StartIcon,
  endIcon: EndIcon,
  onEndIconClick,
}: InputTextFieldProps) {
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
          ),
        },
      }}
      sx={{
        "& input::placeholder": {
          fontSize: "13px",
        },
      }}
    />
  );
}

export function FormInputTextArea({
  id,
  name,
  control,
  rules,
  label,
  defaultLabel,
  required,
  errorMsg = "",
  noColon = false,
  bold = false,
  disabledFn,
  isHidden,
  value,
  onChange,
  placeholder,
  rows = 3,
  disabled,
}: any) {
  const fieldName = id ?? name ?? "field";

  const controller =
    name && control
      ? useController({
          name: fieldName,
          control,
          rules,
        })
      : null;

  const field = controller?.field;
  const error = controller?.fieldState?.error;
  const invalid = !!controller?.fieldState?.invalid;

  if (isHidden) return null;

  const isDisabled = disabled || (disabledFn && disabledFn(fieldName));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    field?.onChange?.(e);
    onChange?.(e);
  };

  return (
    <FormInput
      id={id}
      name={field?.name || fieldName}
      label={label}
      defaultLabel={defaultLabel}
      error={invalid}
      errorMsg={errorMsg || error?.message}
      required={required}
      noColon={noColon}
      bold={bold}
    >
      <TextField
        fullWidth
        multiline
        rows={rows}
        placeholder={placeholder}
        value={field ? (field.value ?? "") : (value ?? "")}
        onChange={handleChange}
        inputRef={field?.ref}
        disabled={isDisabled}
        sx={{
          "& textarea::placeholder": {
            fontSize: "16px",
          },
        }}
      />
    </FormInput>
  );
}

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
}: any) {
  return (
    <Box>
      {(label || required) && (
        <InputLabel
          htmlFor={id ?? name}
          sx={{
            mb: {xs:0,md:1,lg:1},
            textWrap: "wrap",
            color: "label.default",
            fontWeight: bold ? "bold" : "normal",
            ...theme.typography.body1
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
      <FormControl fullWidth sx={{ mb: 2 }} {...props}>
        {children}
        <FormHelperText>{errorMsg}</FormHelperText>
      </FormControl>
    </Box>
  );
}

export function InputText({ type = "text", onChange, ...props }: any) {
  const patterns: Record<Exclude<InputType, "text">, string> = {
    numeric: "^-?[0-9]\\d*\\.?\\d*$", // Allows positive and negative numbers
    int: "^-?[0-9]\\d*$", // Allows positive and negative integers
    tel: "^\\d{0,10}$", // Allows up to 10 digits
    alpha: "^[A-Za-z ]+$", // Allows only alphabetic characters
    positivenumeric: "^[0-9]\\d*\\.?\\d*$", // Allows only positive numbers greater than 0
  };

  let onChangeFinal = (e: React.ChangeEvent<HTMLInputElement>) => {
    const changeVal = e.target.value;

    if (["numeric", "int", "tel", "alpha", "positivenumeric"].includes(type)) {
      if (
        !e.target.validity.valid &&
        changeVal !== "" &&
        (type === "positivenumeric" || changeVal !== "-")
      ) {
        return; 
      }
    }

    if (type === "positivenumeric") {
      const numericValue = parseFloat(changeVal);
      if (numericValue < 0) {
        return; 
      }
    }

    onChange?.(e); 
  };

  return (
    <OutlinedInput
      notched={false}
      size="small"
      {...props}
      sx={{
        "& .MuiOutlinedInput-notchedOutline": {
          border: "none", 
        },
        "&:hover .MuiOutlinedInput-notchedOutline": {
          border: "none",
        },
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          border: "none",
        },
      }}
      {...(["numeric", "int", "positivenumeric"].includes(type)
        ? { type: type === "positivenumeric" ? "decimal" : "tel" }
        : { type: type })}
      inputProps={{
        pattern: (patterns as Record<string, string>)[type], // Apply the pattern based on the type
        inputMode: type === "positivenumeric" ? "decimal" : undefined, // Set inputMode for iOS
        form: {
          autoComplete: "off",
        },
        autoComplete: "off",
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

  if (error?.type == "required") {
    error.message = errorMessage;
  }

  let onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          border: `1px solid ${theme.palette.secondary.contrastText}`,
          borderRadius: "6px",
          width: "100%",
          backgroundColor: isDisabled ? `${theme.palette.secondary.light}` : `${theme.palette.primary.contrastText}`,
          "&:focus-within": {
            borderColor: theme.palette.primary.main,
            boxShadow: "0 0 0 0.2rem #bfdbfe",
          },
        }}
      >
          <InputText
            {...props}
            disabled={isDisabled}
            readOnly={readonly}
            value={field.value ?? ""}
            name={field.name}
            inputRef={field.ref}
            onChange={onChange}
            className="w-full border-none shadow-none"
            style={{
              flex: 1,
              border: "0px !important",
              boxShadow: "none !important", 
              outline: "none !important",
              ...theme.typography.body2
              
            }}
          />

          {props.icon && (
            <Box
              onClick={props.onIconClick}
              sx={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                px: 1, 
                color: "#6c757d",
                
              }}
            >
              {props.icon}
            </Box>
          )}
        </Box>
      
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
  disabled,
  sx,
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
        disabled={disabled}
        sx={sx}
      >
        <MenuItem value="" disabled>
          Select {label}
        </MenuItem>
        {/* {menus.map((item: string) => (
          // <MenuItem key={item} value={item}>
          //   {item}
          // </MenuItem>
           <MenuItem 
      key={item.value ?? item} 
      value={item.value ?? item}
    >
      {item.label ?? item}
    </MenuItem>
        ))} */}
        {menus.map((item: any) => {
          const val = typeof item === "object" ? item.value : item;
          const lab = typeof item === "object" ? item.label : item;

          return (
            <MenuItem key={val} value={val}>
              {lab}
            </MenuItem>
          );
        })}
      </Select>
    </FormInput>
  );
}

export function InputSelect({
  label,
  value,
  onChangevalue,
  menus,
}: InputSelectProps) {
  return (
    <>
      <FormControl fullWidth sx={{ marginTop: 1 }}>
        <InputLabel id="demo-simple-select-label">{label}</InputLabel>
        <Select
          value={value}
          label="Role"
          onChange={onChangevalue}
          sx={{
            fontSize: "14px",
            paddingLeft: 2,
          }}
        >
          {menus.map((item) => {
            return <MenuItem value={item}>{item}</MenuItem>;
          })}
        </Select>
      </FormControl>
    </>
  );
}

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

  const isDisabled = props.disabled || (disabledFn && disabledFn(props.id));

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

export function FormButtonV2({
  id,
  name,
  label,
  width,
  height,
  border, // number (2) -> "2px solid", string ("1px dashed"), or boolean
  className = "",
  disabledFn,
  isHidden = false,
  sx = {}, // sx handled as a prop
  startIcon,
  endIcon,
  onClick,
  ...props
}: any) {
  if (isHidden) return null;

  // Logic to handle the border thickness/style
  const borderStyle =
    typeof border === "number"
      ? `${border}px solid`
      : typeof border === "string"
        ? border
        : border === true
          ? "1px solid"
          : undefined;

  const isDisabled = props.disabled || (disabledFn && disabledFn(id ?? name));

  // Merge everything into the sx object
  const combinedSx = {
    width: width ?? "auto",
    height: height ?? "auto",
    textTransform: "none",
    border: borderStyle,
    ...sx, // User's sx prop handles the color and overrides
  };

  return (
    <Button
      variant={props.variant}
      {...props}
      id={id}
      name={name}
      disabled={isDisabled}
      onClick={onClick}
      sx={combinedSx}
      className={className}
      startIcon={startIcon}
      endIcon={endIcon}
    >
      {label || props.children}
    </Button>
  );
}

export function FormInputNumberV2({
  id,
  name,
  control,
  defaultLabel,
  rules,
  label,
  required,
  errorMsg = "",
  noColon = true,
  ...props
}: any) {
  const {
    field,
    fieldState: { error },
  } = useController({
    name: id ?? name,
    control,
    rules,
  });
  if (error?.type === "required") {
    error.message = "Please fill out this required field";
  }

  return (
    <FormInput
      label={label}
      noColon={noColon}
      errorMsg={error?.message}
      required={required}
      defaultLabel={defaultLabel}
    >
      <TextField
        {...props}
        type="number"
        fullWidth
        value={field.value ?? ""}
        inputRef={field.ref}
        errorMsg={errorMsg || error?.message}
        required={required}
        onChange={(e) => {
          const val = e.target.value;
          field.onChange(val === "" ? "" : Number(val));
        }}
        // 1. Use slotProps instead of inputProps
        slotProps={{
          htmlInput: {
            min: 0,
            step: 1,
            style: { appearance: "textfield" }, // Helps with consistency
          },
        }}
        // 2. Styling the rounded container and arrows via sx
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "8px",
          },
          // Ensures the up/down arrows from your image stay visible
          "& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button":
            {
              opacity: 1,
              margin: 0,
            },
          ...props.sx,
        }}
      />
    </FormInput>
  );
}

const UploadZoneContainer = styled(Box)(({ theme }) => ({
  width: "100%",
  padding: theme.spacing(6, 4),
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: theme.palette.primary.contrastText,
  border: "2px dashed #cbd5e1",
  borderRadius: Number(theme.shape.borderRadius) * 2,
  cursor: "pointer",
  transition: "all 0.2s ease-in-out",
  "&:hover": {
    borderColor: "#94a3b8",
    backgroundColor: "#f8fafc",
  },
}));

export function FormInputFileV2({
  id,
  name,
  control,
  rules,
  label,
  required,
  errorMsg = "",
  noColon = false,
  bold = false,
  isHidden,
  multiple = true,
  existingAttachmentLen = 0,
  runbookStatus,
  isMyTaskView,
}: any) {
  const fieldName = id ?? name ?? "file";

  const {
    field,
    fieldState: { error, invalid },
  } = useController({
    name: fieldName,
    control,
    rules,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (isHidden) return null;

  // Safely get file array length for structure handling
  const filesArray = Array.isArray(field.value)
    ? field.value
    : field.value
      ? [field.value]
      : [];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const newFiles = Array.from(e.target.files);
    const maxSize = 5 * 1024 * 1024;

    const validFiles = newFiles.filter((file) => file.size <= maxSize);
    const existingFiles = Array.isArray(field.value) ? field.value : [];

    field.onChange(
      multiple ? [...existingFiles, ...validFiles] : validFiles[0],
    );

    // Reset input value so the same file can be re-uploaded if removed
    e.target.value = "";
  };

  const removeFile = (indexToRemove: number) => {
    if (multiple) {
      const updated = filesArray.filter(
        (_: any, i: number) => i !== indexToRemove,
      );
      field.onChange(updated);
    } else {
      field.onChange(null);
    }
  };

  const onBoxClick = () => {
    fileInputRef.current?.click();
  };
  return (
    <FormInput
      id={id}
      name={field.name}
      label={label}
      error={invalid}
      errorMsg={errorMsg || error?.message}
      required={required}
      noColon={noColon}
      bold={bold}
    >
      {/* Hidden Native File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: "none" }}
        multiple={multiple}
      />

      {/* CASE 1: Field is BLANK -> Show large white Upload Zone Box */}
      {filesArray.length === 0 && existingAttachmentLen === 0 && (
        <UploadZoneContainer onClick={onBoxClick}>
          <CloudUploadIcon sx={{ fontSize: 40, color: "#64748b", mb: 2 }} />

          <Typography sx={{ color: "#1e293b", fontWeight: 500 }}>
            Choose files to upload
          </Typography>

          <Typography sx={{ color: "#64748b", mb: 2 }}>
            Upload files up to 5MB each
          </Typography>

          <Button
            variant="contained"
            onClick={(e) => {
              e.stopPropagation();
              onBoxClick();
            }}
          >
            Browse file
          </Button>
        </UploadZoneContainer>
      )}

      {/* CASE 2: Field has FILES -> Show dynamic List and inline action Button */}
      {filesArray.length > 0 && (
        <Box>
          <List sx={{ mt: 2 }}>
            {filesArray.map((file: File, index: number) => (
              <ListItem
                key={`${file.name}-${index}`}
                secondaryAction={
                  <IconButton onClick={() => removeFile(index)}>
                    <CloseIcon />
                  </IconButton>
                }
              >
                <ListItemText
                  primary={file.name}
                  secondary={`${(file.size / (1024 * 1024)).toFixed(2)} MB`}
                />
              </ListItem>
            ))}
          </List>

          {/* Inline standalone button displayed only when files exist */}
        </Box>
      )}
      {multiple &&
        (existingAttachmentLen > 0 || filesArray.length > 0) &&
        runbookStatus === "DRAFT" && (
          <Button variant="outlined" onClick={onBoxClick} sx={{ mt: 1 }}>
            Add more files
          </Button>
        )}
      {filesArray.length > 0 && isMyTaskView && (
        <Button variant="outlined" onClick={onBoxClick} sx={{ mt: 1 }}>
          Add more files
        </Button>
      )}
    </FormInput>
  );
}


const PhoneInputComponent = React.forwardRef((props: any, ref: any) => {
  return (
    <input
      {...props}
      ref={ref}
      className="w-full border-none shadow-none"
      style={{
        flex: 1,
        border: "0px none",
        boxShadow: "none",
        outline: "none",
        fontSize: "1rem",
        padding: "8px 12px",
        background: "transparent",
      }}
    />
  );
});
PhoneInputComponent.displayName = 'PhoneInputComponent';

interface FormInputPhoneV2Props {
  id?: string;
  name?: string;
  control?: Control<any>; 
  rules?: Record<string, any>;
  defaultLabel?: string;
  label?: string;
  labelIcon?: React.ReactNode;
  required?: boolean;
  errorMsg?: string;
  disabledFn?: (name: string) => boolean;
  noColon?: boolean;
  isHidden?: boolean;
  bold?: boolean;
  defaultCountry?: CountryCode; 
  [key: string]: any; 
}

export function FormInputPhoneV2({
  id,
  name,
  control,
  rules,
  defaultLabel,
  label,
   labelIcon = <PhoneIcon sx={{ fontSize: '1rem', marginRight: '4px' }} />,
  required,
  errorMsg = "",
  disabledFn,
  noColon = false,
  isHidden,
  bold = false,
  defaultCountry , 
  ...props
}: FormInputPhoneV2Props) {
  const fieldName = id ?? name ?? "phoneField";

  const {
    field,
    fieldState: { invalid, error },
  } = useController({
    name: fieldName,
    control,
    rules: {
      required: required ? "Phone number is required" : false,
      validate: (value) => {
        if (!value && !required) return true;
        return isValidPhoneNumber(value || "") || "Invalid international phone number";
      },
      ...rules,
    },
  });

  const handlePhoneChange = (newValue: string | undefined) => {
    field.onChange?.(newValue || "");
  };

  const isDisabled = props.disabled || (disabledFn && disabledFn(fieldName));

  if (isHidden) {
    return null;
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
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          border: `1px solid ${theme.palette.secondary.contrastText}`,
          borderRadius: "6px",
          width: "100%",
          px: 1.5, 
          backgroundColor: isDisabled ? `${theme.palette.secondary.light}` : `${theme.palette.primary.contrastText}`,
          "&:focus-within": {
            borderColor: theme.palette.primary.main,
            boxShadow: "0 0 0 0.2rem #bfdbfe",
          },
          "& .PhoneInput": {
            width: "100%",
            display: "flex",
            alignItems: "center",
          },
          "& .PhoneInputCountry": {
            marginRight: "8px",
          }
        }}
      >
        <PhoneInput
          {...props}
          disabled={isDisabled}
          value={field.value ?? ""}
          name={field.name}
          international={false}
          ref={field.ref}
          onChange={handlePhoneChange}
          //defaultCountry={defaultCountry|| "NL"}
          inputComponent={PhoneInputComponent} 
        />

        {props.icon && (
          <Box
            onClick={props.onIconClick}
            sx={{
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              px: 1,
              color: "#6c757d",
            }}
          >
            {props.icon}
          </Box>
        )}
      </Box>
    </FormInput>
  );
}

// interface PhoneFieldProps {
//   label?: string;
//   value: string;
//   onChange: (value: string) => void;
//   placeholder?: string;
//   required?: boolean;
//   defaultCountry?: CountryCode;
//   startIcon?: React.ElementType;
// }
// export function InputPhoneField({
//   label,
//   value,
//   onChange,
//   placeholder,
//   required,
//   defaultCountry = "NL",
//   startIcon: StartIcon,
// }: PhoneFieldProps) {
//   const isError =
//     required && (!value || !isValidPhoneNumber(value || ""));

//   return (
//     <Box sx={{ width: "100%", mt: 2 }}>
//       {label && (
//         <Box sx={{ fontSize: "14px", mb: 0.5, fontWeight: 500 }}>
//           {label}
//         </Box>
//       )}

//       <Box
//         sx={{
//           display: "flex",
//           alignItems: "center",
//           border: `1px solid ${
//             isError ? "red" : theme.palette.secondary.contrastText
//           }`,
//           borderRadius: "6px",
//           px: 1.5,
//           backgroundColor: theme.palette.primary.contrastText,
//           "&:focus-within": {
//             borderColor: theme.palette.primary.main,
//             boxShadow: "0 0 0 0.2rem #bfdbfe",
//           },
//         }}
//       >
//         {/* {StartIcon && (
//           <InputAdornment position="start">
//             <StartIcon color="primary" />
//           </InputAdornment>
//         )} */}

//         <PhoneInput
//           value={value}
//           onChange={(val) => onChange(val || "")}
//           defaultCountry={defaultCountry}
//           international
//           placeholder={placeholder}
//           inputComponent={PhoneInputComponent}
//           style={{ width: "100%" }}
//         />
//       </Box>

//       {isError && (
//         <Box sx={{ color: "red", fontSize: "12px", mt: 0.5 }}>
//           Invalid phone number
//         </Box>
//       )}
//     </Box>
//   );
// }
