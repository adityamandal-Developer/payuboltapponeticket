// utils/getVehicleImage.ts
import Car1 from "../../../assets/images/car-icon.svg"
import Car2 from '../../../assets/images/cab-economy.svg'
import AutoRickshaw from '../../../assets/images/auto-rickshaw.svg'
import Bike from '../../../assets/images/bike.svg'
// import ab from '../../../assets/images/car1.png';
export const getVehicleImage = (variant: string) => {
  switch (variant?.toUpperCase()) {
    case "SEDAN":
      return require("../../../assets/images/car1.png");
    case "SUV":
      return require("../../../assets/images/car1.png");
    case "HATCHBACK":
      return require("../../../assets/images/car2.png");
    case "AUTO_RICKSHAW":
      return require("../../../assets/images/auto-rickshaw.png");
    case "TWO_WHEELER":
      return require("../../../assets/images/bike.png");
    default:
      return require("../../../assets/images/car1.png"); // fallback
  }
};

export const getVehicleImageSvg = (variant: string) => {
  switch (variant?.toUpperCase()) {
    case "SEDAN":
      return Car1;
    case "SUV":
      return Car1;
    case "HATCHBACK":
      return Car2;
    case "AUTO_RICKSHAW":
      return AutoRickshaw;
    case "TWO_WHEELER":
      return Bike;
    default:
      return Car1; // fallback
  }
}