import AsyncStorage from '@react-native-async-storage/async-storage';
import { GetMetroTicketStatusApiResponse } from '../services/apis/metro/status/types';

const saveData = async (key: string, value: any) => {
  switch (key) {
    case "TICKET_DETAILS":
      const _id = value._id;
      const getData = await loadData("TICKET_DETAILS");
      if (getData.length > 0) {
        const findIndex = getData.findIndex((item: any) => item._id === _id);
        if (findIndex !== -1) {
          getData[findIndex] = value;
        } else {
          getData.push(value);
        }
      } else {
        getData.push(value);
      }

      getData.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

      if (getData.length > 10) {
        getData.splice(10);
      }

      await AsyncStorage.setItem(key, JSON.stringify(getData));
      break;
  }
};

const loadData = async (key: string, _id?: string) => {
  const result = await AsyncStorage.getItem('TICKET_DETAILS');
  const data = result ? JSON.parse(result) : [];
  switch (key) {
    case "TICKET_DETAILS":
      return data;
    case "MY_TICKETS":
      return data.map((item: GetMetroTicketStatusApiResponse["result"]) => ({
        city: "NA",
        _id: item._id,
        type: "NA",
        flowType: "NA",
        status: item.status,
        startStation: item.startStation,
        destinationStation: item.destinationStation,
        ticketCount: item.ticketCount,
        totalPrice: item.totalPrice,
        updatedAt: "NA",
        createdAt: item.createdAt
      })) || [];
      case "TICKET_WITH_ID":
        return data.find((item: any) => item._id === _id);
  }
};

const setToken = async (token: string) => {
  await AsyncStorage.setItem('authToken', token);
}

const getToken = async () => {
  return await AsyncStorage.getItem('authToken');
}


export { saveData, loadData, setToken, getToken };