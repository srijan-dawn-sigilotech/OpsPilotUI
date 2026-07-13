import PersonIcon from "@mui/icons-material/Person";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import {
  FormInputPhone,
  FormInputSelect,
  FormInputText,
} from "../../components/UI/InputFields";
import { ROLES } from "../../constants/roles";
import type { Control } from "react-hook-form";
import CommonFormModal from "../../components/UI/CommonFormModal";
import PhoneIcon from "@mui/icons-material/Phone";

const RoleMenus = [ROLES.COMMANDER, ROLES.OPERATOR];

type Props = {
  open: boolean;
  title: string;
  onClose: () => void;
  onSubmit: () => void;
  control: Control<any>;
  isLoading?: boolean;
};

export default function OnboardUsers({
  open,
  title,
  onClose,
  onSubmit,
  control,
  isLoading,
}: Props) {
  return (
    <CommonFormModal
      open={open}
      title={title}
      onClose={onClose}
      onSubmit={onSubmit}
      isLoading={isLoading}
    >
      <FormInputText
        control={control}
        name="email"
        type="email"
        label="User Email"
        placeholder="User Email"
        rules={{
          required: "Please enter email",
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Please enter a valid email address",
          },
        }}
        required
        noColon
        labelIcon={<PersonIcon color="primary" />}
      />

      <FormInputText
        control={control}
        name="username"
        label="User Name"
        placeholder="User Name"
        rules={{
          required: "Please enter username",
          minLength: {
            value: 3,
            message: "Username must be at least 3 characters",
          },
        }}
        required
        noColon
        labelIcon={<ApartmentRoundedIcon color="primary" />}
      />
      <FormInputPhone
        id="companyContact"
        name="companyContact"
        control={control}
        label="Contact Number"
        placeholder="Enter Phone Number"
        labelIcon={<PhoneIcon color="primary" />}
        required={false}
        rules={{
          pattern: {
            value: /^[0-9]{7,15}$/,
            message: "Enter a valid phone number",
          },
        }}
        countryCodeName="countryCode"
      />
      <FormInputSelect
        control={control}
        name="role"
        label="Role"
        menus={RoleMenus}
        rules={{ required: "Please select role" }}
        noColon
      />
    </CommonFormModal>
  );
}
