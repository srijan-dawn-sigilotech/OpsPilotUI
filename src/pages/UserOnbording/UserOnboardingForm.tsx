import PersonIcon from "@mui/icons-material/Person";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import {
  FormInputPhoneV2,
  FormInputSelectV2,
  FormInputTextV2,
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
      <FormInputTextV2
        control={control}
        name="email"
        type="email"
        label="User Email"
        placeholder="User Email"
        rules={{ required: "Please enter email" }}
        required
        noColon
        labelIcon={<PersonIcon color="primary" />}
      />

      <FormInputTextV2
        control={control}
        name="username"
        label="User Name"
        placeholder="User Name"
        rules={{ required: "Please enter username" }}
        required
        noColon
        labelIcon={<ApartmentRoundedIcon color="primary" />}
      />
      <FormInputPhoneV2
        id="companyContact"
        name="companyContact"
        control={control}
        label="Contact Number"
        placeholder="Enter Phone Number"
        labelIcon={<PhoneIcon color="primary" />}
        required={false}
        countryCodeName="countryCode"
      />
      <FormInputSelectV2
        control={control}
        name="role"
        label="Role"
        menus={RoleMenus}
        rules={{ required: "Please select role" }}
        //required
        noColon
      />
     
    </CommonFormModal>
  );
}
