import React, { useState } from 'react';
import { Search, Award, Gift, User, Plane, Calendar, Users, MapPin, Filter, Star, Clock, Shield, Menu, X } from 'lucide-react';

interface Flight {
  id: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  price: number;
  class: string;
  stops: number;
}

interface User {
  name: string;
  loyaltyTier: string;
  points: number;
  flightsCompleted: number;
  totalFlights: number;
}

function App() {
  const [activeTab, setActiveTab] = useState('search');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchParams, setSearchParams] = useState({
    from: '',
    to: '',
    departure: '',
    passengers: 1,
    class: 'economy'
  });

  const mockUser: User = {
    name: 'Rajesh Kumar',
    loyaltyTier: 'Gold',
    points: 12500,
    flightsCompleted: 8,
    totalFlights: 10
  };

  const mockFlights: Flight[] = [
    {
      id: '1',
      from: 'Delhi',
      to: 'Mumbai',
      departure: '06:30',
      arrival: '08:45',
      price: 4500,
      class: 'Economy',
      stops: 0
    },
    {
      id: '2',
      from: 'Delhi',
      to: 'Mumbai',
      departure: '14:20',
      arrival: '16:35',
      price: 3800,
      class: 'Economy',
      stops: 0
    }
  ];

  const TabButton = ({ id, label, icon: Icon, isActive, onClick }: any) => (
    <button
      onClick={() => {
        onClick(id);
        setMobileMenuOpen(false);
      }}
      className={`flex items-center gap-2 md:gap-3 px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm font-bold uppercase tracking-wider border-2 transition-all duration-200 w-full md:w-auto ${
        isActive
          ? 'bg-red-600 text-white border-red-600 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)]'
          : 'bg-white text-black border-black hover:bg-red-600 hover:text-white hover:border-red-600 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.4)]'
      }`}
    >
      <Icon size={16} className="md:w-[18px] md:h-[18px]" />
      {label}
    </button>
  );

  const FlightCard = ({ flight }: { flight: Flight }) => (
    <div className="bg-white border-4 border-black p-4 md:p-6 shadow-[6px_6px_0px_0px_rgba(220,38,38,0.8)] mb-4">
      <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
          <div className="text-center">
            <div className="text-xl md:text-2xl font-black">{flight.from}</div>
            <div className="text-md md:text-lg font-bold">{flight.departure}</div>
          </div>
          <div className="flex items-center justify-center gap-2 px-2 md:px-4 min-w-[100px] md:min-w-[120px]">
            <div className="h-1 w-8 md:w-12 bg-red-600"></div>
            <Plane size={20} className="text-red-600 md:w-6 md:h-6 flex-shrink-0" />
            <div className="h-1 w-8 md:w-12 bg-red-600"></div>
          </div>
          <div className="text-center">
            <div className="text-xl md:text-2xl font-black">{flight.to}</div>
            <div className="text-md md:text-lg font-bold">{flight.arrival}</div>
          </div>
        </div>
        <div className="text-center w-full md:w-auto">
          <div className="text-2xl md:text-3xl font-black text-red-600">₹{flight.price}</div>
          <div className="text-xs md:text-sm font-bold">{flight.class}</div>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="text-xs md:text-sm font-bold text-center sm:text-left">
          {flight.stops === 0 ? 'NON-STOP' : `${flight.stops} STOP${flight.stops > 1 ? 'S' : ''}`}
        </div>
        <button className="w-full sm:w-auto bg-red-600 text-white px-4 md:px-6 py-2 md:py-3 border-2 border-black font-bold uppercase tracking-wider shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,0.8)] transition-all text-sm md:text-base">
          Book Now
        </button>
      </div>
    </div>
  );

  const SearchTab = () => (
    <div className="space-y-6 md:space-y-8">
      <div className="bg-white border-4 border-black p-4 md:p-8 shadow-[8px_8px_0px_0px_rgba(220,38,38,0.8)]">
        <h2 className="text-2xl md:text-4xl font-black mb-6 md:mb-8 text-red-600 uppercase tracking-wider">Flight Search</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 3xl:grid-cols-4 ultrawide:grid-cols-6 gap-4 md:gap-6 mb-6 md:mb-8">
          <div className="space-y-2">
            <label className="text-xs md:text-sm font-black uppercase tracking-wider">FROM</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 text-red-600" size={20} />
              <input 
                type="text" 
                placeholder="Delhi"
                className="w-full pl-12 pr-4 py-3 border-4 border-black font-bold text-sm md:text-lg shadow-[3px_3px_0px_0px_rgba(0,0,0,0.4)]"
                value={searchParams.from}
                onChange={(e) => setSearchParams({...searchParams, from: e.target.value})}
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-xs md:text-sm font-black uppercase tracking-wider">TO</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 text-red-600" size={20} />
              <input 
                type="text" 
                placeholder="Mumbai"
                className="w-full pl-12 pr-4 py-3 border-4 border-black font-bold text-sm md:text-lg shadow-[3px_3px_0px_0px_rgba(0,0,0,0.4)]"
                value={searchParams.to}
                onChange={(e) => setSearchParams({...searchParams, to: e.target.value})}
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-xs md:text-sm font-black uppercase tracking-wider">DEPARTURE</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 text-red-600" size={20} />
              <input 
                type="date" 
                className="w-full pl-12 pr-4 py-3 border-4 border-black font-bold text-sm md:text-lg shadow-[3px_3px_0px_0px_rgba(0,0,0,0.4)]"
                value={searchParams.departure}
                onChange={(e) => setSearchParams({...searchParams, departure: e.target.value})}
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-xs md:text-sm font-black uppercase tracking-wider">PASSENGERS</label>
            <div className="relative">
              <Users className="absolute left-3 top-3 text-red-600" size={20} />
              <select 
                className="w-full pl-12 pr-4 py-3 border-4 border-black font-bold text-sm md:text-lg shadow-[3px_3px_0px_0px_rgba(0,0,0,0.4)]"
                value={searchParams.passengers}
                onChange={(e) => setSearchParams({...searchParams, passengers: parseInt(e.target.value)})}
              >
                <option value={1}>1 Passenger</option>
                <option value={2}>2 Passengers</option>
                <option value={3}>3 Passengers</option>
                <option value={4}>4+ Passengers</option>
              </select>
            </div>
          </div>

          {/* Additional filters for ultrawide displays */}
          <div className="space-y-2 hidden ultrawide:block">
            <label className="text-xs md:text-sm font-black uppercase tracking-wider">CLASS</label>
            <div className="relative">
              <select className="w-full px-4 py-3 border-4 border-black font-bold text-sm md:text-lg shadow-[3px_3px_0px_0px_rgba(0,0,0,0.4)]">
                <option value="economy">Economy</option>
                <option value="business">Business</option>
              </select>
            </div>
          </div>

          <div className="space-y-2 hidden ultrawide:block">
            <label className="text-xs md:text-sm font-black uppercase tracking-wider">STOPS</label>
            <div className="relative">
              <select className="w-full px-4 py-3 border-4 border-black font-bold text-sm md:text-lg shadow-[3px_3px_0px_0px_rgba(0,0,0,0.4)]">
                <option value="any">Any Stops</option>
                <option value="nonstop">Non-stop Only</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 md:gap-4 mb-6 md:mb-8 ultrawide:hidden">
          <div className="flex items-center gap-2">
            <input type="radio" id="economy" name="class" value="economy" className="w-4 h-4 md:w-5 md:h-5" defaultChecked />
            <label htmlFor="economy" className="font-bold text-sm md:text-lg">ECONOMY</label>
          </div>
          <div className="flex items-center gap-2">
            <input type="radio" id="business" name="class" value="business" className="w-4 h-4 md:w-5 md:h-5" />
            <label htmlFor="business" className="font-bold text-sm md:text-lg">BUSINESS</label>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="nonstop" className="w-4 h-4 md:w-5 md:h-5" />
            <label htmlFor="nonstop" className="font-bold text-sm md:text-lg">NON-STOP ONLY</label>
          </div>
        </div>

        <button className="w-full bg-red-600 text-white py-3 md:py-4 px-6 md:px-8 border-4 border-black text-lg md:text-xl font-black uppercase tracking-wider shadow-[6px_6px_0px_0px_rgba(0,0,0,0.8)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] transition-all">
          <Search className="inline mr-3" size={20} />
          Search Flights
        </button>
      </div>

      <div className="bg-red-600 text-white border-4 border-black p-4 md:p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.8)]">
        <h3 className="text-xl md:text-2xl font-black mb-4 uppercase">Special Offers</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 3xl:grid-cols-4 ultrawide:grid-cols-6 gap-4">
          <div className="bg-white text-black p-4 border-2 border-black">
            <div className="text-sm md:text-lg font-black">ROUND TRIP</div>
            <div className="text-xs md:text-sm font-bold">Save 15% Extra</div>
          </div>
          <div className="bg-white text-black p-4 border-2 border-black">
            <div className="text-sm md:text-lg font-black">EARLY BIRD</div>
            <div className="text-xs md:text-sm font-bold">Book 30 Days Ahead</div>
          </div>
          <div className="bg-white text-black p-4 border-2 border-black">
            <div className="text-sm md:text-lg font-black">LOYALTY</div>
            <div className="text-xs md:text-sm font-bold">Members Get 20% Off</div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-2xl md:text-3xl font-black mb-4 md:mb-6 uppercase tracking-wider">Available Flights</h3>
        {mockFlights.map(flight => (
          <FlightCard key={flight.id} flight={flight} />
        ))}
      </div>
    </div>
  );

  const RewardsTab = () => (
    <div className="space-y-6 md:space-y-8">
      <div className="bg-white border-4 border-black p-4 md:p-8 shadow-[8px_8px_0px_0px_rgba(220,38,38,0.8)]">
        <h2 className="text-2xl md:text-4xl font-black mb-6 md:mb-8 text-red-600 uppercase tracking-wider">Rewards & Loyalty</h2>
        
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 md:gap-8">
          <div className="space-y-4 md:space-y-6">
            <div className="bg-red-600 text-white p-4 md:p-6 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)]">
              <div className="flex items-center gap-3 mb-4">
                <Star className="text-yellow-400" size={24} />
                <div>
                  <div className="text-xl md:text-2xl font-black">{mockUser.loyaltyTier} MEMBER</div>
                  <div className="text-md md:text-lg font-bold">{mockUser.name}</div>
                </div>
              </div>
              <div className="text-3xl md:text-4xl font-black">{mockUser.points.toLocaleString()}</div>
              <div className="text-md md:text-lg font-bold">BLUE CHIPS POINTS</div>
            </div>

            <div className="bg-white border-4 border-black p-4 md:p-6 shadow-[4px_4px_0px_0px_rgba(220,38,38,0.8)]">
              <div className="text-xl md:text-2xl font-black mb-4">FLIGHT PROGRESS</div>
              <div className="text-md md:text-lg font-bold mb-2">
                {mockUser.flightsCompleted} / {mockUser.totalFlights} Flights to Next Reward
              </div>
              <div className="w-full bg-gray-300 h-4 md:h-6 border-2 border-black">
                <div 
                  className="bg-red-600 h-full transition-all duration-500"
                  style={{ width: `${(mockUser.flightsCompleted / mockUser.totalFlights) * 100}%` }}
                ></div>
              </div>
              <div className="text-xs md:text-sm font-bold mt-2">2 more flights for FREE UPGRADE!</div>
            </div>
          </div>

          <div className="space-y-4 md:space-y-6">
            <div className="bg-white border-4 border-black p-4 md:p-6 shadow-[4px_4px_0px_0px_rgba(220,38,38,0.8)]">
              <div className="text-xl md:text-2xl font-black mb-4 text-red-600">LOYALTY TIERS</div>
              <div className="space-y-3">
                <div className={`p-3 border-2 ${mockUser.loyaltyTier === 'Silver' ? 'bg-gray-200 border-black' : 'border-gray-300'}`}>
                  <div className="font-black text-sm md:text-base">SILVER</div>
                  <div className="text-xs md:text-sm font-bold">5% Bonus Points</div>
                </div>
                <div className={`p-3 border-2 ${mockUser.loyaltyTier === 'Gold' ? 'bg-yellow-200 border-black' : 'border-gray-300'}`}>
                  <div className="font-black text-sm md:text-base">GOLD</div>
                  <div className="text-xs md:text-sm font-bold">10% Bonus Points + Priority Boarding</div>
                </div>
                <div className={`p-3 border-2 ${mockUser.loyaltyTier === 'Platinum' ? 'bg-purple-200 border-black' : 'border-gray-300'}`}>
                  <div className="font-black text-sm md:text-base">PLATINUM</div>
                  <div className="text-xs md:text-sm font-bold">15% Bonus + Lounge Access</div>
                </div>
              </div>
            </div>

            <div className="bg-red-600 text-white border-4 border-black p-4 md:p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)]">
              <div className="text-xl md:text-2xl font-black mb-4">REDEEM POINTS</div>
              <div className="space-y-3">
                <button className="w-full bg-white text-black p-3 border-2 border-black font-bold hover:bg-gray-100 transition-all text-xs md:text-sm">
                  SEAT UPGRADE (5,000 pts)
                </button>
                <button className="w-full bg-white text-black p-3 border-2 border-black font-bold hover:bg-gray-100 transition-all text-xs md:text-sm">
                  LOUNGE ACCESS (3,000 pts)
                </button>
                <button className="w-full bg-white text-black p-3 border-2 border-black font-bold hover:bg-gray-100 transition-all text-xs md:text-sm">
                  FREE FLIGHT (15,000 pts)
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const OffersTab = () => (
    <div className="space-y-6 md:space-y-8">
      <div className="bg-white border-4 border-black p-4 md:p-8 shadow-[8px_8px_0px_0px_rgba(220,38,38,0.8)]">
        <h2 className="text-2xl md:text-4xl font-black mb-6 md:mb-8 text-red-600 uppercase tracking-wider">Deals & Packages</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-4 ultrawide:grid-cols-5 gap-4 md:gap-6">
          <div className="bg-red-600 text-white border-4 border-black p-4 md:p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)]">
            <div className="text-xl md:text-2xl font-black mb-3">DIWALI SPECIAL</div>
            <div className="text-md md:text-lg font-bold mb-4">Up to 40% OFF</div>
            <div className="text-xs md:text-sm mb-4">Valid on all domestic flights. Book before Oct 31st.</div>
            <button className="bg-white text-black px-3 md:px-4 py-2 border-2 border-black font-bold uppercase text-xs md:text-sm">
              Book Now
            </button>
          </div>

          <div className="bg-white border-4 border-black p-4 md:p-6 shadow-[4px_4px_0px_0px_rgba(220,38,38,0.8)]">
            <div className="text-xl md:text-2xl font-black mb-3 text-red-600">FLIGHT + HOTEL</div>
            <div className="text-md md:text-lg font-bold mb-4">Save ₹3,000</div>
            <div className="text-xs md:text-sm mb-4">Complete vacation packages to Goa, Kerala & more.</div>
            <button className="bg-red-600 text-white px-3 md:px-4 py-2 border-2 border-black font-bold uppercase text-xs md:text-sm">
              Explore
            </button>
          </div>

          <div className="bg-yellow-400 border-4 border-black p-4 md:p-6 shadow-[4px_4px_0px_0px_rgba(220,38,38,0.8)]">
            <div className="text-xl md:text-2xl font-black mb-3">FLASH SALE</div>
            <div className="text-md md:text-lg font-bold mb-4">₹2,999 Only</div>
            <div className="text-xs md:text-sm mb-4">Delhi-Mumbai. Limited seats. Ends in 6 hours!</div>
            <button className="bg-red-600 text-white px-3 md:px-4 py-2 border-2 border-black font-bold uppercase text-xs md:text-sm">
              Grab Deal
            </button>
          </div>

          <div className="bg-white border-4 border-black p-4 md:p-6 shadow-[4px_4px_0px_0px_rgba(220,38,38,0.8)]">
            <div className="text-xl md:text-2xl font-black mb-3 text-red-600">ROUND TRIP</div>
            <div className="text-md md:text-lg font-bold mb-4">Extra 15% OFF</div>
            <div className="text-xs md:text-sm mb-4">Book return flights and save more on every trip.</div>
            <button className="bg-red-600 text-white px-3 md:px-4 py-2 border-2 border-black font-bold uppercase text-xs md:text-sm">
              Book Return
            </button>
          </div>

          <div className="bg-green-400 border-4 border-black p-4 md:p-6 shadow-[4px_4px_0px_0px_rgba(220,38,38,0.8)]">
            <div className="text-xl md:text-2xl font-black mb-3">ECO TRAVEL</div>
            <div className="text-md md:text-lg font-bold mb-4">Carbon Offset</div>
            <div className="text-xs md:text-sm mb-4">Fly green with our sustainable travel options.</div>
            <button className="bg-white text-black px-3 md:px-4 py-2 border-2 border-black font-bold uppercase text-xs md:text-sm">
              Learn More
            </button>
          </div>

          <div className="bg-red-600 text-white border-4 border-black p-4 md:p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)] sm:col-span-2 lg:col-span-1">
            <div className="text-xl md:text-2xl font-black mb-3">REFER & EARN</div>
            <div className="text-md md:text-lg font-bold mb-4">₹500 Each</div>
            <div className="text-xs md:text-sm mb-4">You and your friend both get ₹500 credit!</div>
            <button className="bg-white text-black px-3 md:px-4 py-2 border-2 border-black font-bold uppercase text-xs md:text-sm">
              Refer Now
            </button>
          </div>
        </div>
      </div>

      <div className="bg-red-600 text-white border-4 border-black p-4 md:p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.8)]">
        <h3 className="text-2xl md:text-3xl font-black mb-4 md:mb-6 uppercase">Popular Destinations</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 3xl:grid-cols-8 ultrawide:grid-cols-10 gap-3 md:gap-4">
          {['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Goa', 'Pune', 'Hyderabad'].map(city => (
            <div key={city} className="bg-white text-black p-3 md:p-4 border-2 border-black text-center">
              <div className="text-sm md:text-lg font-black">{city}</div>
              <div className="text-xs md:text-sm font-bold">From ₹2,999</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const ProfileTab = () => (
    <div className="space-y-6 md:space-y-8">
      <div className="bg-white border-4 border-black p-4 md:p-8 shadow-[8px_8px_0px_0px_rgba(220,38,38,0.8)]">
        <h2 className="text-2xl md:text-4xl font-black mb-6 md:mb-8 text-red-600 uppercase tracking-wider">Profile & Support</h2>
        
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 md:gap-8">
          <div className="space-y-4 md:space-y-6">
            <div className="bg-red-600 text-white border-4 border-black p-4 md:p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)]">
              <div className="text-xl md:text-2xl font-black mb-4">USER PROFILE</div>
              <div className="space-y-2 text-sm md:text-base">
                <div><span className="font-bold">Name:</span> {mockUser.name}</div>
                <div><span className="font-bold">Tier:</span> {mockUser.loyaltyTier} Member</div>
                <div><span className="font-bold">Points:</span> {mockUser.points.toLocaleString()}</div>
                <div><span className="font-bold">Flights This Year:</span> {mockUser.flightsCompleted}</div>
              </div>
              <button className="mt-4 bg-white text-black px-3 md:px-4 py-2 border-2 border-black font-bold uppercase text-xs md:text-sm">
                Edit Profile
              </button>
            </div>

            <div className="bg-white border-4 border-black p-4 md:p-6 shadow-[4px_4px_0px_0px_rgba(220,38,38,0.8)]">
              <div className="text-xl md:text-2xl font-black mb-4 text-red-600">PREFERENCES</div>
              <div className="space-y-3">
                <div>
                  <label className="font-bold block mb-1 text-xs md:text-sm">Preferred Class:</label>
                  <select className="w-full p-2 border-2 border-black font-bold text-xs md:text-sm">
                    <option>Economy</option>
                    <option>Business</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold block mb-1 text-xs md:text-sm">Seat Preference:</label>
                  <select className="w-full p-2 border-2 border-black font-bold text-xs md:text-sm">
                    <option>Window</option>
                    <option>Aisle</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold block mb-1 text-xs md:text-sm">Meal Preference:</label>
                  <select className="w-full p-2 border-2 border-black font-bold text-xs md:text-sm">
                    <option>Vegetarian</option>
                    <option>Non-Vegetarian</option>
                    <option>Vegan</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 md:space-y-6">
            <div className="bg-white border-4 border-black p-4 md:p-6 shadow-[4px_4px_0px_0px_rgba(220,38,38,0.8)]">
              <div className="text-xl md:text-2xl font-black mb-4 text-red-600">FLIGHT HISTORY</div>
              <div className="space-y-3">
                <div className="border-2 border-gray-300 p-3">
                  <div className="font-bold text-xs md:text-sm">Delhi → Mumbai</div>
                  <div className="text-xs font-bold">Oct 15, 2024 • ₹4,500</div>
                </div>
                <div className="border-2 border-gray-300 p-3">
                  <div className="font-bold text-xs md:text-sm">Bangalore → Chennai</div>
                  <div className="text-xs font-bold">Sep 22, 2024 • ₹3,200</div>
                </div>
                <div className="border-2 border-gray-300 p-3">
                  <div className="font-bold text-xs md:text-sm">Goa → Delhi</div>
                  <div className="text-xs font-bold">Aug 18, 2024 • ₹5,100</div>
                </div>
              </div>
            </div>

            <div className="bg-red-600 text-white border-4 border-black p-4 md:p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)]">
              <div className="text-xl md:text-2xl font-black mb-4">SUPPORT & HELP</div>
              <div className="space-y-3">
                <button className="w-full bg-white text-black p-3 border-2 border-black font-bold hover:bg-gray-100 transition-all flex items-center gap-3 text-xs md:text-sm">
                  <Shield size={16} />
                  Flight Status & Updates
                </button>
                <button className="w-full bg-white text-black p-3 border-2 border-black font-bold hover:bg-gray-100 transition-all flex items-center gap-3 text-xs md:text-sm">
                  <Clock size={16} />
                  Check-in & Boarding Pass
                </button>
                <button className="w-full bg-white text-black p-3 border-2 border-black font-bold hover:bg-gray-100 transition-all flex items-center gap-3 text-xs md:text-sm">
                  <User size={16} />
                  24/7 Customer Support
                </button>
              </div>
            </div>

            <div className="bg-yellow-400 border-4 border-black p-4 md:p-6 shadow-[4px_4px_0px_0px_rgba(220,38,38,0.8)]">
              <div className="text-xl md:text-2xl font-black mb-4">BOARDING PASS</div>
              <div className="bg-white border-2 border-black p-4 text-center">
                <div className="text-4xl md:text-6xl mb-2">✈️</div>
                <div className="font-bold text-xs md:text-sm">QR CODE SCANNER</div>
                <div className="text-xs">Show at airport gates</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'search':
        return <SearchTab />;
      case 'rewards':
        return <RewardsTab />;
      case 'offers':
        return <OffersTab />;
      case 'profile':
        return <ProfileTab />;
      default:
        return <SearchTab />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-red-600 text-white border-b-8 border-black">
        <div className="max-w-9xl mx-auto px-4 py-4 md:py-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-2 md:gap-4 flex-shrink-0">
              <img 
                src="/Gemini_Generated_Image.png" 
                alt="Kingfisher Airlines - Flop to Fab Revival" 
                className="h-16 md:h-24 lg:h-32 w-auto"
              />
              <div className="ml-2 md:ml-8">
                <h1 className="text-2xl md:text-4xl lg:text-5xl ultrawide:text-6xl font-black uppercase tracking-wider">Kingfisher 2.0</h1>
                <p className="text-sm md:text-lg lg:text-xl font-bold uppercase tracking-wide mt-1 md:mt-2">by Vedant</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-4 flex-shrink-0">
              <div className="text-right">
                <div className="text-sm lg:text-lg font-bold">Welcome Back,</div>
                <div className="text-lg lg:text-2xl ultrawide:text-3xl font-black">{mockUser.name}</div>
              </div>
              <div className="w-12 h-12 lg:w-16 lg:h-16 bg-white border-4 border-black flex items-center justify-center">
                <User className="text-red-600" size={24} />
              </div>
            </div>
            {/* Mobile User Info */}
            <div className="md:hidden flex items-center gap-2">
              <div className="text-right">
                <div className="text-xs font-bold">Welcome,</div>
                <div className="text-sm font-black">{mockUser.name}</div>
              </div>
              <div className="w-10 h-10 bg-white border-2 border-black flex items-center justify-center">
                <User className="text-red-600" size={20} />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b-4 border-black sticky top-0 z-50">
        <div className="max-w-9xl mx-auto px-4 py-4 md:py-6">
          {/* Desktop Navigation */}
          <div className="hidden md:flex flex-wrap gap-4 justify-center lg:justify-start ultrawide:justify-center">
            <TabButton
              id="search"
              label="Flight Search"
              icon={Search}
              isActive={activeTab === 'search'}
              onClick={setActiveTab}
            />
            <TabButton
              id="rewards"
              label="Rewards"
              icon={Award}
              isActive={activeTab === 'rewards'}
              onClick={setActiveTab}
            />
            <TabButton
              id="offers"
              label="Deals & Offers"
              icon={Gift}
              isActive={activeTab === 'offers'}
              onClick={setActiveTab}
            />
            <TabButton
              id="profile"
              label="Profile"
              icon={User}
              isActive={activeTab === 'profile'}
              onClick={setActiveTab}
            />
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold uppercase">Navigation</span>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 border-2 border-black bg-white hover:bg-red-600 hover:text-white transition-all"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
            
            {mobileMenuOpen && (
              <div className="mt-4 space-y-2 bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(220,38,38,0.8)]">
                <TabButton
                  id="search"
                  label="Flight Search"
                  icon={Search}
                  isActive={activeTab === 'search'}
                  onClick={setActiveTab}
                />
                <TabButton
                  id="rewards"
                  label="Rewards"
                  icon={Award}
                  isActive={activeTab === 'rewards'}
                  onClick={setActiveTab}
                />
                <TabButton
                  id="offers"
                  label="Deals & Offers"
                  icon={Gift}
                  isActive={activeTab === 'offers'}
                  onClick={setActiveTab}
                />
                <TabButton
                  id="profile"
                  label="Profile"
                  icon={User}
                  isActive={activeTab === 'profile'}
                  onClick={setActiveTab}
                />
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-9xl mx-auto px-4 py-6 md:py-8">
        {renderTabContent()}
      </main>

      {/* Footer */}
      <footer className="bg-black text-white border-t-8 border-red-600">
        <div className="max-w-9xl mx-auto px-4 py-6 md:py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 3xl:grid-cols-4 ultrawide:grid-cols-6 gap-6 md:gap-8">
            <div className="sm:col-span-2 lg:col-span-1 ultrawide:col-span-2">
              <h4 className="text-md md:text-lg font-black mb-3 md:mb-4 uppercase">About Kingfisher</h4>
              <p className="font-bold text-sm md:text-base">Flying you to success, one journey at a time.</p>
            </div>
            <div>
              <h4 className="text-md md:text-lg font-black mb-3 md:mb-4 uppercase">Quick Links</h4>
              <ul className="space-y-2 font-bold text-sm md:text-base">
                <li>About Us</li>
                <li>Fleet</li>
                <li>Destinations</li>
                <li>Careers</li>
              </ul>
            </div>
            <div>
              <h4 className="text-md md:text-lg font-black mb-3 md:mb-4 uppercase">Support</h4>
              <ul className="space-y-2 font-bold text-sm md:text-base">
                <li>Customer Care</li>
                <li>Baggage Policy</li>
                <li>Terms & Conditions</li>
                <li>Privacy Policy</li>
              </ul>
            </div>
            <div>
              <h4 className="text-md md:text-lg font-black mb-3 md:mb-4 uppercase">Contact</h4>
              <div className="space-y-2 font-bold text-sm md:text-base">
                <div>📞 1800-XXX-XXXX</div>
                <div>✉️ hello@kingfisher.com</div>
                <div>🌐 www.kingfisher.com</div>
              </div>
            </div>
            {/* Additional sections for ultrawide displays */}
            <div className="hidden ultrawide:block">
              <h4 className="text-md md:text-lg font-black mb-3 md:mb-4 uppercase">Services</h4>
              <ul className="space-y-2 font-bold text-sm md:text-base">
                <li>Premium Lounges</li>
                <li>In-flight Dining</li>
                <li>Priority Check-in</li>
                <li>Extra Baggage</li>
              </ul>
            </div>
            <div className="hidden ultrawide:block">
              <h4 className="text-md md:text-lg font-black mb-3 md:mb-4 uppercase">Partnerships</h4>
              <ul className="space-y-2 font-bold text-sm md:text-base">
                <li>Hotel Partners</li>
                <li>Car Rental</li>
                <li>Travel Insurance</li>
                <li>Credit Cards</li>
              </ul>
            </div>
          </div>
          <div className="border-t-4 border-red-600 mt-6 md:mt-8 pt-4 md:pt-6 text-center">
            <p className="font-bold text-sm md:text-lg">© 2024 KINGFISHER AIRLINES. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;