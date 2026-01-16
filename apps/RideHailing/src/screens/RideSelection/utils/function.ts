// utils/formatVehicleType.ts
export const formatVehicleType = (type?: string) => {
  switch (type) {
    case 'AUTO_RICKSHAW':
      return 'Auto Rickshaw';
    case 'TWO_WHEELER':
      return 'Bike';
    case 'CAB':
      return 'Cab';
    default:
      return type;
  }
};

