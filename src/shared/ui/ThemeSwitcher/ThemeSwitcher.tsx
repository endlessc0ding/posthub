import { AppButton } from "../AppButton/AppButton";
import Theme from "@/shared/assets/icons/theme.svg";
// import User from "@/shared/assets/icons/user.png";

export const ThemeSwitcher = (props: any) => {
  return (
    <AppButton {...props} variant="icon">
      <Theme />
    </AppButton>
  );
};
