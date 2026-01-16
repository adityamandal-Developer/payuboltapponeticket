export const orderData = [
  {
    _id: '68efaecf4820a041a9675700',
    provider_id: 'HRS_505',
    bpp_id: 'ondc.sequelstring.com/seller/protocol',
    transaction_id: '03a784a6-f653-4a8b-a988-6d8f9a79b359',
    OrderId: '7b7204ee-2d74-4e11-9d3b-5051e1ad16ad',
    OrderStatus: 'ACTIVE',
    RideState: 'RIDE_ASSIGNED',
    driverDetail: {
      contact: {
        phone: '9856798567',
      },
      person: {
        name: 'Ayush Chad',
      },
    },
    vehicleDetail: {
      category: 'CAB',
      variant: 'SUV',
      make: 'Bajaj',
      model: 'Compact RE',
      registration: 'KA-01-AD-9876',
    },
    tripDetail: {
      startlocation: {
        gps: '28.499149,77.161544',
        name: 'short description of the location',
      },
      endlocation: {
        gps: '28.459497,77.026638',
        name: 'short description of the location',
      },
    },
    Otp: {
      token: '632241',
      valid_to: '2025-10-15T14:35:17.830Z',
    },
    faireDetail: {
      estimatedFare: '210.00',
      minFare: '190',
      maxFare: '230',
      currency: 'INR',
      fareBreakup: [
        {
          title: 'DISTANCE_FARE',
          price: '180.00',
        },
        {
          title: 'BASE_FARE',
          price: '30',
        },
      ],
      farePolicy: [
        {
          policyType: 'MIN_FARE',
          amount: '30',
        },
        {
          policyType: 'BUYER_ADDITIONAL_AMOUNT',
          amount: '20',
        },
        {
          policyType: 'MIN_FARE_DISTANCE_KM',
          amount: '2',
        },
        {
          policyType: 'PER_KM_CHARGE',
          amount: '15',
        },
        {
          policyType: 'PICKUP_CHARGE',
          amount: '10',
        },
        {
          policyType: 'WAITING_CHARGE_PER_MIN',
          amount: '2',
        },
        {
          policyType: 'NIGHT_CHARGE_MULTIPLIER',
          amount: '1.5',
        },
        {
          policyType: 'NIGHT_SHIFT_START_TIME',
          amount: '22:00:00',
        },
        {
          policyType: 'NIGHT_SHIFT_END_TIME',
          amount: '05:00:00',
        },
      ],
    },
    created_at: {
      $date: '2025-10-15T14:25:19.021Z',
    },
    updated_at: {
      $date: '2025-10-15T14:25:19.021Z',
    },
    __v: 0,
  },
];