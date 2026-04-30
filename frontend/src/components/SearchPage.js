import axios from 'axios';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const propertyData = [
  {
    id: 1,
    city: 'Mumbai',
    area: 'Andheri East',
    type: 'Apartment',
    bedrooms: 2,
    price: 9500000,
    sqft: 980,
    status: 'Ready to move',
    description: 'Modern 2 BHK apartment close to the metro and shopping.',
  },
  {
    id: 2,
    city: 'Delhi',
    area: 'Gurgaon',
    type: 'Flat',
    bedrooms: 3,
    price: 14500000,
    sqft: 1350,
    status: 'New listing',
    description: 'Bright 3 BHK flat in a secure gated community with gym access.',
  },
  {
    id: 3,
    city: 'Bengaluru',
    area: 'Koramangala',
    type: 'Apartment',
    bedrooms: 1,
    price: 7800000,
    sqft: 720,
    status: 'Prime location',
    description: 'Compact studio apartment ideal for a single professional.',
  },
  {
    id: 4,
    city: 'Pune',
    area: 'Koregaon Park',
    type: 'Apartment',
    bedrooms: 3,
    price: 13200000,
    sqft: 1550,
    status: 'Luxury finish',
    description: 'Spacious 3 BHK with premium kitchen and balcony views.',
  },
  {
    id: 5,
    city: 'Chennai',
    area: 'Adyar',
    type: 'Flat',
    bedrooms: 2,
    price: 8600000,
    sqft: 1040,
    status: 'Good resale',
    description: 'Ready-to-move 2 BHK flat near parks and schools.',
  },
  {
    id: 6,
    city: 'Hyderabad',
    area: 'Hitech City',
    type: 'Apartment',
    bedrooms: 4,
    price: 17800000,
    sqft: 1980,
    status: 'High demand',
    description: 'Large 4 BHK apartment ideal for families and home office.',
  },
  {
    id: 7,
    city: 'Sharanpur',
    area: 'Rampur',
    type: 'Flat',
    bedrooms: 2,
    price: 5500000,
    sqft: 850,
    status: 'Ready to move',
    description: 'Cozy 2 BHK flat in Rampur village, close to local markets.',
  },
  {
    id: 8,
    city: 'Sharanpur',
    area: 'Bilaspur',
    type: 'Apartment',
    bedrooms: 3,
    price: 7200000,
    sqft: 1100,
    status: 'Under construction',
    description: 'Modern 3 BHK apartment in Bilaspur area, upcoming amenities.',
  },
  {
    id: 9,
    city: 'Sharanpur',
    area: 'Kamalpur',
    type: 'Flat',
    bedrooms: 1,
    price: 4200000,
    sqft: 650,
    status: 'New listing',
    description: 'Affordable 1 BHK flat in Kamalpur village, ideal for first-time buyers.',
  },
  {
    id: 10,
    city: 'Sharanpur',
    area: 'Sultanpur',
    type: 'Apartment',
    bedrooms: 4,
    price: 9500000,
    sqft: 1400,
    status: 'Luxury finish',
    description: 'Spacious 4 BHK in Sultanpur, with garden and parking.',
  },
  {
    id: 11,
    city: 'Sharanpur',
    area: 'Nawabpur',
    type: 'Flat',
    bedrooms: 2,
    price: 6100000,
    sqft: 920,
    status: 'Prime location',
    description: '2 BHK flat near Nawabpur center, convenient for daily needs.',
  },
  {
    id: 12,
    city: 'Sharanpur',
    area: 'Hasanpur',
    type: 'Apartment',
    bedrooms: 3,
    price: 7800000,
    sqft: 1200,
    status: 'Good resale',
    description: 'Well-maintained 3 BHK apartment in Hasanpur village.',
  },
  {
    id: 13,
    city: 'Sharanpur',
    area: 'Fatehpur',
    type: 'Flat',
    bedrooms: 1,
    price: 3800000,
    sqft: 580,
    status: 'Ready to move',
    description: 'Budget-friendly 1 BHK in Fatehpur, perfect for singles.',
  },
  {
    id: 14,
    city: 'Sharanpur',
    area: 'Akbarpur',
    type: 'Apartment',
    bedrooms: 2,
    price: 6500000,
    sqft: 950,
    status: 'High demand',
    description: '2 BHK apartment in Akbarpur, with community facilities.',
  },
  {
    id: 15,
    city: 'Sharanpur',
    area: 'Jalalpur',
    type: 'Flat',
    bedrooms: 3,
    price: 8200000,
    sqft: 1250,
    status: 'New listing',
    description: '3 BHK flat in Jalalpur village, family-friendly.',
  },
  {
    id: 16,
    city: 'Sharanpur',
    area: 'Bahadurpur',
    type: 'Apartment',
    bedrooms: 4,
    price: 10200000,
    sqft: 1500,
    status: 'Luxury finish',
    description: 'Luxurious 4 BHK in Bahadurpur, with modern interiors.',
  },
  {
    id: 17,
    city: 'Sharanpur',
    area: 'Chandpur',
    type: 'Flat',
    bedrooms: 2,
    price: 5700000,
    sqft: 880,
    status: 'Prime location',
    description: '2 BHK flat in Chandpur, near schools and hospitals.',
  },
  {
    id: 18,
    city: 'Sharanpur',
    area: 'Durgapur',
    type: 'Apartment',
    bedrooms: 3,
    price: 7500000,
    sqft: 1150,
    status: 'Under construction',
    description: 'Upcoming 3 BHK apartment in Durgapur area.',
  },
  {
    id: 19,
    city: 'Sharanpur',
    area: 'Eidpur',
    type: 'Flat',
    bedrooms: 1,
    price: 4500000,
    sqft: 700,
    status: 'Good resale',
    description: '1 BHK flat in Eidpur village, value for money.',
  },
  {
    id: 20,
    city: 'Sharanpur',
    area: 'Faridpur',
    type: 'Apartment',
    bedrooms: 2,
    price: 6800000,
    sqft: 1000,
    status: 'Ready to move',
    description: '2 BHK apartment in Faridpur, peaceful surroundings.',
  },
  {
    id: 21,
    city: 'Sharanpur',
    area: 'Ghazipur',
    type: 'Flat',
    bedrooms: 3,
    price: 8900000,
    sqft: 1300,
    status: 'High demand',
    description: '3 BHK flat in Ghazipur, growing neighborhood.',
  },
  {
    id: 22,
    city: 'Sharanpur',
    area: 'Husainpur',
    type: 'Apartment',
    bedrooms: 4,
    price: 11500000,
    sqft: 1600,
    status: 'New listing',
    description: '4 BHK apartment in Husainpur, spacious and airy.',
  },
  {
    id: 23,
    city: 'Sharanpur',
    area: 'Imampur',
    type: 'Flat',
    bedrooms: 2,
    price: 6200000,
    sqft: 930,
    status: 'Luxury finish',
    description: '2 BHK flat in Imampur, with balcony views.',
  },
  {
    id: 24,
    city: 'Sharanpur',
    area: 'Jahangirpur',
    type: 'Apartment',
    bedrooms: 3,
    price: 7900000,
    sqft: 1180,
    status: 'Prime location',
    description: '3 BHK apartment in Jahangirpur, central location.',
  },
  {
    id: 25,
    city: 'Sharanpur',
    area: 'Kashipur',
    type: 'Flat',
    bedrooms: 1,
    price: 4100000,
    sqft: 620,
    status: 'Under construction',
    description: '1 BHK flat in Kashipur village, upcoming project.',
  },
  {
    id: 26,
    city: 'Sharanpur',
    area: 'Lalpur',
    type: 'Apartment',
    bedrooms: 2,
    price: 6600000,
    sqft: 970,
    status: 'Good resale',
    description: '2 BHK apartment in Lalpur, well-connected.',
  },
  {
    id: 27,
    city: 'Sharanpur',
    area: 'Mahmudpur',
    type: 'Flat',
    bedrooms: 3,
    price: 8500000,
    sqft: 1270,
    status: 'Ready to move',
    description: '3 BHK flat in Mahmudpur, family oriented.',
  },
  {
    id: 28,
    city: 'Sharanpur',
    area: 'Nasirpur',
    type: 'Apartment',
    bedrooms: 4,
    price: 10800000,
    sqft: 1550,
    status: 'High demand',
    description: '4 BHK apartment in Nasirpur, premium features.',
  },
  {
    id: 29,
    city: 'Sharanpur',
    area: 'Omarpur',
    type: 'Flat',
    bedrooms: 2,
    price: 5900000,
    sqft: 900,
    status: 'New listing',
    description: '2 BHK flat in Omarpur village, affordable.',
  },
  {
    id: 30,
    city: 'Sharanpur',
    area: 'Pirpur',
    type: 'Apartment',
    bedrooms: 3,
    price: 7700000,
    sqft: 1130,
    status: 'Luxury finish',
    description: '3 BHK apartment in Pirpur, modern design.',
  },
  {
    id: 31,
    city: 'Sharanpur',
    area: 'Qasimpur',
    type: 'Flat',
    bedrooms: 1,
    price: 4300000,
    sqft: 660,
    status: 'Prime location',
    description: '1 BHK flat in Qasimpur, convenient access.',
  },
  {
    id: 32,
    city: 'Sharanpur',
    area: 'Rahimpur',
    type: 'Apartment',
    bedrooms: 2,
    price: 6400000,
    sqft: 940,
    status: 'Under construction',
    description: '2 BHK apartment in Rahimpur, upcoming development.',
  },
  {
    id: 33,
    city: 'Sharanpur',
    area: 'Salimpur',
    type: 'Flat',
    bedrooms: 3,
    price: 8100000,
    sqft: 1220,
    status: 'Good resale',
    description: '3 BHK flat in Salimpur, resale value.',
  },
  {
    id: 34,
    city: 'Sharanpur',
    area: 'Tariqpur',
    type: 'Apartment',
    bedrooms: 4,
    price: 9900000,
    sqft: 1450,
    status: 'Ready to move',
    description: '4 BHK apartment in Tariqpur, ready to occupy.',
  },
  {
    id: 35,
    city: 'Sharanpur',
    area: 'Umarpur',
    type: 'Flat',
    bedrooms: 2,
    price: 6000000,
    sqft: 910,
    status: 'High demand',
    description: '2 BHK flat in Umarpur, popular area.',
  },
  {
    id: 36,
    city: 'Saharanpur',
    area: 'Vijaypur',
    type: 'Apartment',
    bedrooms: 3,
    price: 7600000,
    sqft: 1160,
    status: 'New listing',
    description: '3 BHK apartment in Vijaypur, new project.',
  },
  {
    id: 37,
    city: 'Saharanpur',
    area: 'Delhi Road',
    type: 'Apartment',
    bedrooms: 3,
    price: 5500000,
    sqft: 1200,
    status: 'Ready to move',
    description: '3 BHK apartment on Delhi Road, well-connected.',
  },
  {
    id: 38,
    city: 'Saharanpur',
    area: 'Court Road',
    type: 'Flat',
    bedrooms: 2,
    price: 4200000,
    sqft: 950,
    status: 'Good resale',
    description: '2 BHK flat on Court Road, near courts and offices.',
  },
  {
    id: 39,
    city: 'Saharanpur',
    area: 'Behat Road',
    type: 'House',
    bedrooms: 4,
    price: 7500000,
    sqft: 1800,
    status: 'Prime location',
    description: '4 BHK house on Behat Road, spacious with garden.',
  },
  {
    id: 40,
    city: 'Saharanpur',
    area: 'Avas Vikas',
    type: 'Apartment',
    bedrooms: 2,
    price: 3800000,
    sqft: 900,
    status: 'Under construction',
    description: '2 BHK apartment in Avas Vikas colony.',
  },
  {
    id: 41,
    city: 'Saharanpur',
    area: 'Pant Vihar',
    type: 'Flat',
    bedrooms: 3,
    price: 5000000,
    sqft: 1300,
    status: 'New listing',
    description: '3 BHK flat in Pant Vihar, family-friendly.',
  },
  {
    id: 42,
    city: 'Saharanpur',
    area: 'Janak Nagar',
    type: 'House',
    bedrooms: 3,
    price: 6200000,
    sqft: 1500,
    status: 'Luxury finish',
    description: '3 BHK house in Janak Nagar, modern interiors.',
  },
  {
    id: 43,
    city: 'Saharanpur',
    area: 'Dehradun Road',
    type: 'Apartment',
    bedrooms: 1,
    price: 3000000,
    sqft: 700,
    status: 'Ready to move',
    description: '1 BHK apartment on Dehradun Road, budget option.',
  },
  {
    id: 44,
    city: 'Saharanpur',
    area: 'Railway Road',
    type: 'Flat',
    bedrooms: 2,
    price: 4100000,
    sqft: 1000,
    status: 'High demand',
    description: '2 BHK flat on Railway Road, near station.',
  },
  {
    id: 45,
    city: 'Saharanpur',
    area: 'Link Road',
    type: 'Apartment',
    bedrooms: 3,
    price: 5800000,
    sqft: 1400,
    status: 'Prime location',
    description: '3 BHK apartment on Link Road, central.',
  },
  {
    id: 46,
    city: 'Saharanpur',
    area: 'Punjabi Bagh',
    type: 'House',
    bedrooms: 4,
    price: 8000000,
    sqft: 2000,
    status: 'Good resale',
    description: '4 BHK house in Punjabi Bagh, large plot.',
  },
  {
    id: 47,
    city: 'Saharanpur',
    area: 'Navin Nagar',
    type: 'Flat',
    bedrooms: 2,
    price: 3900000,
    sqft: 950,
    status: 'New listing',
    description: '2 BHK flat in Navin Nagar, upcoming area.',
  },
  {
    id: 48,
    city: 'Saharanpur',
    area: 'Gill Colony',
    type: 'Apartment',
    bedrooms: 3,
    price: 5200000,
    sqft: 1250,
    status: 'Luxury finish',
    description: '3 BHK apartment in Gill Colony, premium.',
  },
  {
    id: 49,
    city: 'Saharanpur',
    area: 'Numaish Camp',
    type: 'Flat',
    bedrooms: 2,
    price: 3600000,
    sqft: 850,
    status: 'Ready to move',
    description: '2 BHK flat in Numaish Camp, affordable.',
  },
  {
    id: 50,
    city: 'Saharanpur',
    area: 'Haqikat Nagar',
    type: 'House',
    bedrooms: 3,
    price: 6000000,
    sqft: 1600,
    status: 'High demand',
    description: '3 BHK house in Haqikat Nagar, popular.',
  },
  {
    id: 51,
    city: 'Saharanpur',
    area: 'Parsvnath City',
    type: 'Apartment',
    bedrooms: 2,
    price: 4500000,
    sqft: 1100,
    status: 'Under construction',
    description: '2 BHK apartment in Parsvnath City.',
  },
  {
    id: 52,
    city: 'Saharanpur',
    area: 'Behat',
    type: 'Land',
    bedrooms: 0,
    price: 2500000,
    sqft: 2000,
    status: 'Ready to move',
    description: 'Land plot in Behat, for construction.',
  },
  {
    id: 53,
    city: 'Saharanpur',
    area: 'Deoband',
    type: 'House',
    bedrooms: 3,
    price: 4800000,
    sqft: 1400,
    status: 'Good resale',
    description: '3 BHK house in Deoband, resale.',
  },
  {
    id: 54,
    city: 'Saharanpur',
    area: 'Gangoh',
    type: 'Flat',
    bedrooms: 2,
    price: 3200000,
    sqft: 900,
    status: 'New listing',
    description: '2 BHK flat in Gangoh, budget-friendly.',
  },
  {
    id: 55,
    city: 'Saharanpur',
    area: 'Nakur',
    type: 'Land',
    bedrooms: 0,
    price: 1800000,
    sqft: 2500,
    status: 'Prime location',
    description: 'Land in Nakur, agricultural area.',
  },
  {
    id: 56,
    city: 'Saharanpur',
    area: 'Nanauta',
    type: 'House',
    bedrooms: 2,
    price: 3500000,
    sqft: 1200,
    status: 'Ready to move',
    description: '2 BHK house in Nanauta, cozy.',
  },
  // Roorkee properties added by dataset import
  {
    id: 57,
    city: 'Roorkee',
    area: 'Civil Lines',
    type: 'Apartment',
    bedrooms: 3,
    price: 6000000,
    sqft: 1200,
    status: 'Prime location',
    description: 'Spacious 3 BHK apartment in Civil Lines with easy city access.',
  },
  {
    id: 58,
    city: 'Roorkee',
    area: 'IIT Roorkee Area',
    type: 'Apartment',
    bedrooms: 2,
    price: 5250000,
    sqft: 1000,
    status: 'New listing',
    description: 'Modern 2 BHK apartment near IIT Roorkee campus.',
  },
  {
    id: 59,
    city: 'Roorkee',
    area: 'Ramnagar',
    type: 'Flat',
    bedrooms: 2,
    price: 3750000,
    sqft: 900,
    status: 'Ready to move',
    description: 'Comfortable 2 BHK flat in Ramnagar with great neighborhood access.',
  },
  {
    id: 60,
    city: 'Roorkee',
    area: 'Ganeshpur',
    type: 'Land',
    bedrooms: 0,
    price: 2750000,
    sqft: 1500,
    status: 'Available land',
    description: 'Open land parcel in Ganeshpur ideal for residential construction.',
  },
  {
    id: 61,
    city: 'Roorkee',
    area: 'Salempur Rajputan',
    type: 'Apartment',
    bedrooms: 3,
    price: 4500000,
    sqft: 1100,
    status: 'Good resale',
    description: '3 BHK apartment in Salempur Rajputan with modern amenities.',
  },
  {
    id: 62,
    city: 'Roorkee',
    area: 'Delhi Road',
    type: 'Flat',
    bedrooms: 2,
    price: 4150000,
    sqft: 950,
    status: 'New listing',
    description: 'Bright 2 BHK flat near Delhi Road with easy transport links.',
  },
  {
    id: 63,
    city: 'Roorkee',
    area: 'Piran Kaliyar Road',
    type: 'Land',
    bedrooms: 0,
    price: 2350000,
    sqft: 1800,
    status: 'Land parcel',
    description: 'Large land plot on Piran Kaliyar Road close to main roads.',
  },
  {
    id: 64,
    city: 'Roorkee',
    area: 'Railway Road',
    type: 'Apartment',
    bedrooms: 3,
    price: 6350000,
    sqft: 1300,
    status: 'Prime location',
    description: '3 BHK apartment on Railway Road with convenient commuting options.',
  },
  {
    id: 65,
    city: 'Roorkee',
    area: 'BSM Tiraha',
    type: 'Flat',
    bedrooms: 1,
    price: 2650000,
    sqft: 700,
    status: 'Budget friendly',
    description: 'Compact 1 BHK flat near BSM Tiraha ideal for first-time buyers.',
  },
  {
    id: 66,
    city: 'Roorkee',
    area: 'Adarsh Nagar',
    type: 'Apartment',
    bedrooms: 2,
    price: 4850000,
    sqft: 1050,
    status: 'Ready to move',
    description: '2 BHK apartment in Adarsh Nagar with family-friendly surroundings.',
  },
  {
    id: 67,
    city: 'Roorkee',
    area: 'Madhopur',
    type: 'Land',
    bedrooms: 0,
    price: 2000000,
    sqft: 2000,
    status: 'Available land',
    description: 'Open land plot in Madhopur suitable for residential development.',
  },
  {
    id: 68,
    city: 'Roorkee',
    area: 'Bhagwanpur',
    type: 'Apartment',
    bedrooms: 3,
    price: 4400000,
    sqft: 1150,
    status: 'Good resale',
    description: 'Well-located 3 BHK apartment in Bhagwanpur.',
  },
  {
    id: 69,
    city: 'Roorkee',
    area: 'Dhanauri',
    type: 'Flat',
    bedrooms: 2,
    price: 3350000,
    sqft: 900,
    status: 'New listing',
    description: '2 BHK flat in Dhanauri with easy access to local services.',
  },
  {
    id: 70,
    city: 'Roorkee',
    area: 'Landhaura',
    type: 'Land',
    bedrooms: 0,
    price: 1700000,
    sqft: 2200,
    status: 'Land parcel',
    description: 'Large land parcel in Landhaura, ready for construction.',
  },
  {
    id: 71,
    city: 'Roorkee',
    area: 'Laksar Road',
    type: 'Apartment',
    bedrooms: 3,
    price: 5500000,
    sqft: 1250,
    status: 'Prime location',
    description: 'Spacious 3 BHK apartment on Laksar Road with modern finishes.',
  },
  {
    id: 72,
    city: 'Roorkee',
    area: 'Kaliyar',
    type: 'Flat',
    bedrooms: 2,
    price: 3000000,
    sqft: 850,
    status: 'Ready to move',
    description: 'Cozy 2 BHK flat in Kaliyar with excellent connectivity.',
  },
  {
    id: 73,
    city: 'Roorkee',
    area: 'Mohanpura',
    type: 'Apartment',
    bedrooms: 2,
    price: 4250000,
    sqft: 1000,
    status: 'Good resale',
    description: '2 BHK apartment in Mohanpura with convenient amenities.',
  },
  {
    id: 74,
    city: 'Roorkee',
    area: 'Ashok Nagar',
    type: 'Flat',
    bedrooms: 1,
    price: 2250000,
    sqft: 650,
    status: 'Budget friendly',
    description: 'Small 1 BHK flat in Ashok Nagar perfect for singles.',
  },
  {
    id: 75,
    city: 'Roorkee',
    area: 'Shivpuram',
    type: 'Apartment',
    bedrooms: 3,
    price: 5750000,
    sqft: 1200,
    status: 'Ready to move',
    description: 'Well-appointed 3 BHK apartment in Shivpuram.',
  },
  {
    id: 76,
    city: 'Roorkee',
    area: 'Nehru Nagar',
    type: 'Flat',
    bedrooms: 2,
    price: 3900000,
    sqft: 950,
    status: 'New listing',
    description: '2 BHK flat in Nehru Nagar near schools and shops.',
  },
  {
    id: 77,
    city: 'Roorkee',
    area: 'Toda Kalyanpur',
    type: 'Land',
    bedrooms: 0,
    price: 1400000,
    sqft: 2500,
    status: 'Land parcel',
    description: 'Large agricultural land plot in Toda Kalyanpur.',
  },
  {
    id: 78,
    city: 'Roorkee',
    area: 'Belra',
    type: 'Land',
    bedrooms: 0,
    price: 1250000,
    sqft: 2600,
    status: 'Available land',
    description: 'Ready land parcel in Belra with a quiet neighborhood.',
  },
  {
    id: 79,
    city: 'Roorkee',
    area: 'Nagla Imarti',
    type: 'Flat',
    bedrooms: 2,
    price: 3150000,
    sqft: 900,
    status: 'Prime location',
    description: '2 BHK flat in Nagla Imarti with good local amenities.',
  },
  {
    id: 80,
    city: 'Roorkee',
    area: 'Chudiala',
    type: 'Apartment',
    bedrooms: 3,
    price: 4750000,
    sqft: 1100,
    status: 'Good resale',
    description: '3 BHK apartment in Chudiala with modern facilities.',
  },
  {
    id: 81,
    city: 'Roorkee',
    area: 'Puhana',
    type: 'Land',
    bedrooms: 0,
    price: 1050000,
    sqft: 3000,
    status: 'Land parcel',
    description: 'Spacious land plot in Puhana available for development.',
  },
  {
    id: 82,
    city: 'Roorkee',
    area: 'Imlikhera',
    type: 'Flat',
    bedrooms: 1,
    price: 2100000,
    sqft: 700,
    status: 'Budget friendly',
    description: 'Compact 1 BHK flat in Imlikhera ideal for easy living.',
  },
  {
    id: 83,
    city: 'Roorkee',
    area: 'Saharanpur Road Area',
    type: 'Apartment',
    bedrooms: 3,
    price: 5900000,
    sqft: 1300,
    status: 'Prime location',
    description: 'Premium 3 BHK apartment along Saharanpur Road.',
  },
  {
    id: 84,
    city: 'Roorkee',
    area: 'Haridwar Road Area',
    type: 'Apartment',
    bedrooms: 2,
    price: 5150000,
    sqft: 1100,
    status: 'Ready to move',
    description: '2 BHK apartment near Haridwar Road with great connectivity.',
  },
  {
    id: 85,
    city: 'Roorkee',
    area: 'Rampur',
    type: 'Land',
    bedrooms: 0,
    price: 1550000,
    sqft: 2400,
    status: 'Available land',
    description: 'Large land parcel in Rampur for new projects.',
  },
  {
    id: 86,
    city: 'Roorkee',
    area: 'Khanjarpur',
    type: 'Flat',
    bedrooms: 2,
    price: 3550000,
    sqft: 950,
    status: 'New listing',
    description: '2 BHK flat in Khanjarpur with affordable pricing.',
  },
];

const SearchPage = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('propsense_user') || '{}');
  const [city, setCity] = useState('');
  const [type, setType] = useState('');
  const [bedrooms, setBedrooms] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minSqft, setMinSqft] = useState('');
  const [maxSqft, setMaxSqft] = useState('');
  const [compareIds, setCompareIds] = useState([]);
  const [showPurchaseForm, setShowPurchaseForm] = useState(false);
  const [customerName, setCustomerName] = useState(user.name || '');
  const [purchaseEmail, setPurchaseEmail] = useState(user.email || '');
  const [purchasePhone, setPurchasePhone] = useState(user.phone || '');
  const [purchaseMessage, setPurchaseMessage] = useState('');
  const [submissionStatus, setSubmissionStatus] = useState('');
  const [submissionError, setSubmissionError] = useState('');

  const filteredProperties = useMemo(() => {
    return propertyData.filter((property) => {
      if (city && !property.city.toLowerCase().includes(city.toLowerCase())) {
        return false;
      }
      if (type && property.type !== type) {
        return false;
      }
      if (bedrooms && property.bedrooms !== Number(bedrooms)) {
        return false;
      }
      if (minPrice && property.price < Number(minPrice)) {
        return false;
      }
      if (maxPrice && property.price > Number(maxPrice)) {
        return false;
      }
      if (minSqft && property.sqft < Number(minSqft)) {
        return false;
      }
      if (maxSqft && property.sqft > Number(maxSqft)) {
        return false;
      }
      return true;
    });
  }, [city, type, bedrooms, minPrice, maxPrice, minSqft, maxSqft]);

  const compareList = propertyData.filter((property) => compareIds.includes(property.id));

  const toggleCompare = (id) => {
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handlePurchaseRequest = async (event) => {
    event.preventDefault();
    setSubmissionStatus('');
    setSubmissionError('');

    if (!customerName.trim() || !purchaseEmail.trim() || !purchasePhone.trim()) {
      setSubmissionError('Please fill in your name, email, and phone.');
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/purchase', {
        customerName: customerName.trim(),
        email: purchaseEmail.trim(),
        phone: purchasePhone.trim(),
        message: purchaseMessage.trim(),
        selectedProperties: compareList.map((property) => ({
          type: property.type,
          city: property.city,
          area: property.area,
          bedrooms: property.bedrooms,
          price: property.price,
          sqft: property.sqft,
          status: property.status,
        })),
      });

      setSubmissionStatus('Your purchase request has been sent successfully. Admin can now view customer details in MongoDB Compass.');
      setSubmissionError('');
      setShowPurchaseForm(false);
      setCompareIds([]);
      setPurchaseMessage('');
    } catch (error) {
      setSubmissionError(error.response?.data?.message || 'Unable to submit the purchase request.');
    }
  };

  return (
    <section className="search-page">
      <div className="search-hero">
        <div>
          <span className="eyebrow">Property search</span>
          <h1>Find apartments by city, room count, price, and square feet.</h1>
          <p>Use the filters below to locate the right apartment or flat and compare the best matches.</p>
        </div>
        <div className="hero-button-group">
          <button className="button secondary" onClick={() => navigate('/dashboard')}>
            Back to dashboard
          </button>
          <button
            className="button accent"
            onClick={() => window.location.href = 'mailto:harshraaj3435@gmail.com?subject=PropSense%20Admin'}
          >
            Contact admin
          </button>
          <div className="contact-note">
            <a className="contact-link" href="mailto:harshraaj3435@gmail.com?subject=PropSense%20Admin">
              📧 harshraaj3435@gmail.com
            </a>
            <a className="contact-link" href="tel:+917352058379">
              📞 +91 73520 58379
            </a>
          </div>
        </div>
      </div>

      <div className="search-panel">
        <div className="search-field">
          <label>City</label>
          <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Search city" />
        </div>
        <div className="search-field">
          <label>Apartment / Flat</label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">Any type</option>
            <option value="Apartment">Apartment</option>
            <option value="Flat">Flat</option>
          </select>
        </div>
        <div className="search-field">
          <label>Bedrooms</label>
          <select value={bedrooms} onChange={(e) => setBedrooms(e.target.value)}>
            <option value="">Any</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
          </select>
        </div>
        <div className="search-field">
          <label>Min price</label>
          <input type="number" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="₹0" />
        </div>
        <div className="search-field">
          <label>Max price</label>
          <input type="number" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="₹20,000,000" />
        </div>
        <div className="search-field">
          <label>Min sqft</label>
          <input type="number" value={minSqft} onChange={(e) => setMinSqft(e.target.value)} placeholder="0" />
        </div>
        <div className="search-field">
          <label>Max sqft</label>
          <input type="number" value={maxSqft} onChange={(e) => setMaxSqft(e.target.value)} placeholder="2000" />
        </div>
      </div>

      <div className="property-summary">
        <p>
          Showing <strong>{filteredProperties.length}</strong> matching properties across {propertyData.length} listings.
        </p>
      </div>

      <div className="search-actions">
        <button
          className="button primary search-listing-button"
          onClick={() => document.getElementById('property-list')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Search listings
        </button>
        <button
          className="button primary compare-action-button"
          disabled={compareList.length === 0}
          onClick={() => document.getElementById('compare-panel')?.scrollIntoView({ behavior: 'smooth' })}
        >
          {compareList.length > 0
            ? `Compare ${compareList.length} selected listing${compareList.length > 1 ? 's' : ''}`
            : 'Select listings to compare'}
        </button>
      </div>

      <div id="property-list" className="property-list">
        {filteredProperties.map((property) => (
          <article key={property.id} className="property-card">
            <div className="property-header">
              <div>
                <span className="eyebrow">{property.type}</span>
                <h2>{property.area}, {property.city}</h2>
              </div>
              <div>
                <button
                  className={`button ${compareIds.includes(property.id) ? 'secondary' : 'primary'}`}
                  onClick={() => toggleCompare(property.id)}
                >
                  {compareIds.includes(property.id) ? 'Remove' : 'Compare'}
                </button>
              </div>
            </div>
            <p>{property.description}</p>
            <div className="property-details">
              <span>{property.bedrooms} BHK</span>
              <span>{property.sqft} sqft</span>
              <span>₹{property.price.toLocaleString()}</span>
              <span>{property.status}</span>
            </div>
          </article>
        ))}
      </div>

      {compareList.length > 0 && (
        <div id="compare-panel" className="compare-panel">
          <div className="compare-panel-header">
            <h3>Compare selected</h3>
            <button
              className="button accent purchase-button"
              onClick={() => setShowPurchaseForm(true)}
            >
              I want to purchase
            </button>
          </div>

          <div className="compare-grid">
            {compareList.map((property) => (
              <div key={property.id} className="compare-card">
                <p className="eyebrow">{property.type}</p>
                <strong>{property.bedrooms} BHK</strong>
                <p>{property.area}, {property.city}</p>
                <p>₹{property.price.toLocaleString()} · {property.sqft} sqft</p>
                <p>{property.description}</p>
              </div>
            ))}
          </div>

          {showPurchaseForm && (
            <div className="purchase-panel">
              <h4>Purchase request</h4>
              <p>Send your details along with selected listings so admin can connect with you quickly.</p>
              {submissionStatus && <p className="success-message">{submissionStatus}</p>}
              {submissionError && <p className="form-error">{submissionError}</p>}
              <form className="purchase-form" onSubmit={handlePurchaseRequest}>
                <div className="purchase-field">
                  <label>Name</label>
                  <input
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your name"
                    required
                  />
                </div>
                <div className="purchase-field">
                  <label>Email</label>
                  <input
                    type="email"
                    value={purchaseEmail}
                    onChange={(e) => setPurchaseEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                  />
                </div>
                <div className="purchase-field">
                  <label>Phone</label>
                  <input
                    type="tel"
                    value={purchasePhone}
                    onChange={(e) => setPurchasePhone(e.target.value)}
                    placeholder="Enter your phone number"
                    required
                  />
                </div>
                <div className="purchase-field">
                  <label>Message</label>
                  <textarea
                    value={purchaseMessage}
                    onChange={(e) => setPurchaseMessage(e.target.value)}
                    placeholder="Add a note for admin"
                  />
                </div>
                <div className="purchase-actions">
                  <button type="submit" className="button primary">
                    Submit purchase request
                  </button>
                  <button
                    type="button"
                    className="button secondary"
                    onClick={() => setShowPurchaseForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default SearchPage;
