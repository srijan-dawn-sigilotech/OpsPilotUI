import { TextField, InputAdornment, IconButton, InputLabel, Select, MenuItem, FormControl, type SelectChangeEvent } from "@mui/material";
import React from "react";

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
