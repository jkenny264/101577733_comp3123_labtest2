import api from './api';


//Fetch weather
export const getWeather = async (city) => {
  try {
    const response = await api.get('?q=' + city + '&appid=72039a681bf1c2fffd58da68ce130c5f');
    return response.data;
  } catch (error) {
    console.error('Error fetching weather:', error);
    throw error;
  }
};
