import {
  routeStorage,
  themeConfigStorage,
  menuRouteStorage,
} from "../../../shared/services";
import { Button } from "../../../shared/components/ui";

const ResetLocalStorageButton = () => {
  const handleChange = () => {
    themeConfigStorage.resetConfig();
    routeStorage.resetRoute();
    menuRouteStorage.resetRoute();
  };
  return <Button onClick={handleChange} children="Reset" />;
};

export { ResetLocalStorageButton };
