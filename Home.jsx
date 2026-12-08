import React from 'react'
import './Home.css'
import biryani from '../assets/biryani.jpg'
import dosa from '../assets/dosa.jpg'
import puranPoli from '../assets/images.jpg'
import indianThali from '../assets/indianThali.jpg'
import nonVeg from '../assets/nonVeg.jpg'
import paniPuri from '../assets/paniPuri.jpg'
import pavBhaji from '../assets/pavbhaji.jpg'
import samosa from '../assets/samosa.jpg'
import vadaPav from '../assets/vadaPav.jpg'
import idli from '../assets/idli.jpg'
import pasta from '../assets/pasta.jpg'
import Noodles from '../assets/Noodles.jpg'
import FishFry from '../assets/fishFry.jpg'
import paneerButter from '../assets/paneerButter.jpg'
import CrabFood from '../assets/CrabFood.jpg'
import FriedRice from '../assets/FriedRice.jpg'
import EggCurry from '../assets/EggCurry.jpg'
import Modak from '../assets/Modak.jpg'
import pizza from '../assets/pizza.jpg'
import cake from '../assets/cake.jpg'
import Card from './Card'

const Home = ({cart,setCart}) => {
  let cardData =[
    {
      id: 1,
      name: "Biryani",
      img: biryani,
      price: 80,
    },
    {
      id: 2,
      name: "Dosa",
      img: dosa,
      price: 100,
    },
    {
      id: 3,
      name: "Puran Poli",
      img: puranPoli,
      price: 60,
    },
    {
      id: 4,
      name: "Indian Thali",
      img: indianThali,
      price: 150,
    },
    {
      id: 5,
      name: "Non-Veg Thali",
      img: nonVeg,
      price: 200,
    },
    {
      id: 6,
      name: "Pani Puri",
      img: paniPuri,
      price: 40,
    },
    {
      id: 7,
      name: "Pav Bhaji",
      img: pavBhaji,
      price: 90,
    },
    {
      id: 8,
      name: "Samosa",
      img: samosa,
      price: 20,
    },
    {
      id: 9,
      name: "Vada Pav",
      img: vadaPav,
      price: 25,
    },
    {
      id: 10,
      name: "Idli",
      img: idli,
      price: 50,
    },
    { id: 11,
      name: "Pasta", 
      img: pasta, 
      price: 120 },
    { id: 12, 
      name: "Noodles", 
      img: Noodles, 
      price: 110 },
    { id: 13, 
      name: "Fish Fry", 
      img: FishFry, 
      price: 180 },
    { id: 14, 
      name: "Paneer Butter Masala", 
      img: paneerButter, 
      price: 160 },
    { id: 15, 
      name: "Crab Curry", 
      img: CrabFood, 
      price: 250 },
    { id: 16, 
      name: "Fried Rice", 
      img: FriedRice, 
      price: 130 },
    { id: 17, 
      name: "Egg Curry", 
      img: EggCurry, 
      price: 140 },
    { id: 18, 
      name: "Modak", 
      img: Modak, 
      price: 70 },
    { id: 19, 
      name: "Pizza", 
      img: pizza, 
      price: 200 },
    { id: 20, 
      name: "Cake", 
      img: cake, 
      price: 150 },
  ]
  return (
    <div>
      <Card cardData={cardData} cart={cart} setCart={setCart}/>
    </div>
  )
}

export default Home