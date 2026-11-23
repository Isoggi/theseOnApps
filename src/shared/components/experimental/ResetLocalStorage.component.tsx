import {
  routeStorage,
  themeConfigStorage,
  menuRouteStorage,
} from "../../services";
import { Button } from "../ui";

const ResetLocalStorageButton = () => {
  const handleChange = () => {
    themeConfigStorage.resetConfig();
    routeStorage.resetRoute();
    menuRouteStorage.resetRoute();
  };
  return <Button onClick={handleChange} children="Reset" />;
};

export { ResetLocalStorageButton };
