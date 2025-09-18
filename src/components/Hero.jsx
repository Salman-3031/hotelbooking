import React from 'react'
import { assets, cities } from '../assets/assets'

const Hero = () => {
    return (
        <section className='bg-[url("/src/assets/heroImage.png")] bg-no-repeat bg-cover'>
            <div className='container min-h-screen pt-[75px] md:pt-10 pb-2 flex flex-col justify-center text-white space-y-2'>
                <div className='sm:max-w-[50vw]'>
                    <p className='text-sm bg-indigo-500/70 inline-block px-2 py-[2px]  rounded-full'>The Ultimate Hotel Experience</p>
                    <h1 className='text-6xl font-playfair font-extrabold leading-[60px]'>Discover Your Perfect Gateway Destination</h1>
                    <p className='text-gray-200'>Unparalleled luxury and comfort await at the world's most exclusive
                        hotels and resorts. Start your journey today.</p>
                </div>

                <form className='bg-white text-gray-600 rounded-lg px-6 py-2 flex flex-col md:flex-row w-full md:w-max gap-10 !mt-10'>

                    <div>
                        <div className='flex items-center gap-2'>
                            <img src={assets.locationIcon} alt="locationIcon" />
                            <label htmlFor="destinationInput">Destination</label>
                        </div>
                        <input list='destinations' id="destinationInput" type="text" className=" rounded border border-gray-200  px-3 py-1.5 mt-1.5 text-sm outline-none" placeholder="Type here" required />
                        <datalist id='destinations'>
                            {cities.map((city, i) => (
                                <option value={city} key={i}></option>
                            ))}
                        </datalist>
                    </div>

                    <div>
                        <div className='flex items-center gap-2'>
                            <img src={assets.calenderIcon} alt="calenderIcon" />
                            <label htmlFor="checkIn">Check in</label>
                        </div>
                        <input id="checkIn" type="date" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" />
                    </div>

                    <div>
                        <div className='flex items-center gap-2'>
                            <img src={assets.calenderIcon} alt="calenderIcon" />
                            <label htmlFor="checkOut">Check out</label>
                        </div>
                        <input id="checkOut" type="date" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" />
                    </div>

                    <div className='flex md:flex-col max-md:gap-2 max-md:items-center'>
                        <label htmlFor="guests">Guests</label>
                        <input min={1} max={4} id="guests" type="number" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none  max-w-16" placeholder="0" />
                    </div>

                    <button className='flex items-center justify-center gap-1 rounded-md bg-black py-3 px-4 text-white my-auto cursor-pointer max-md:w-full max-md:py-1' >
                        <img src={assets.searchIcon} alt="searchIcon" />
                        <span>Search</span>
                    </button>
                </form>
            </div>
        </section>
    )
}

export default Hero