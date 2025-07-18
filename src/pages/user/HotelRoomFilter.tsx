// src/components/HotelRoomFilter.tsx
import React from 'react';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@/components/ui/collapsible';
import { Card } from '@/components/ui/card';
import { ChevronDown, ChevronUp } from 'lucide-react';
import SearchBar from '@/components/common/SearchBar';
import useRoomFilter from '@/hooks/useFilter';
import { ROOM_TYPES, FACILITIES, FLOORS, GUEST_RATINGS, ROOM_STATUSES } from '@/constants';

const HotelRoomFilter = () => {
  const {
    filterState,
    rooms,
    loading,
    error,
    openFacilities,
    openRoomType,
    setOpenFacilities,
    setOpenRoomType,
    handleSearch,
    updateRange,
    updateFacilities,
    updateGuestRating,
    updateRoomType,
    updateFloor,
    updateMinPrice,
    updateMaxPrice,
  } = useRoomFilter();

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value) || 0;
    updateMinPrice(value);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value) || 1000;
    updateMaxPrice(value);
  };

  return (
    <>
      <SearchBar onSearch={handleSearch} loading={loading} error={error} />

      <div className="flex gap-28">
        <div className="w-[280px] flex-shrink-0 mt-32 ml-7">
          <div className="p-4">
            <h2 className="mb-4 text-2xl font-semibold text-[#565656]">Filter By</h2>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-7">
                <p className="text-sm text-primary">Your Budget For Per Night</p>
                <Slider
                  value={filterState.range || [0, 1000]}
                  onValueChange={updateRange}
                  min={0}
                  max={1000}
                  step={100}
                  className="w-[226px]"
                />
                <div className="flex space-x-2 text-muted-foreground">
                  <Input
                    type="number"
                    id="minPrice"
                    value={filterState.range ? filterState.range[0] : undefined}
                    onChange={handleMinChange}
                    placeholder="Min Price $"
                    className="w-[109px] placeholder:text-xs text-xs placeholder:text-[#A6A6A6]"
                    min={0}
                  />
                  <Input
                    type="number"
                    id="maxPrice"
                    value={filterState.range ? filterState.range[1] : undefined}
                    onChange={handleMaxChange}
                    placeholder="Max Price $"
                    className="w-[109px] placeholder:text-xs text-xs placeholder:text-[#A6A6A6]"
                    min={0}
                  />
                </div>
              </div>

              <Collapsible open={openFacilities} onOpenChange={setOpenFacilities}>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-semibold text-[#565656]">Room Facilities</h3>
                  {FACILITIES.slice(0, 4).map((item) => (
                    <div key={item.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={item.id}
                        checked={filterState.selectedFacilities?.includes(item.id) || false}
                        onCheckedChange={(checked: boolean) => updateFacilities(item.id, checked)}
                      />
                      <Label htmlFor={item.id} className="text-xs text-muted-foreground">
                        {item.label}
                      </Label>
                    </div>
                  ))}
                  <CollapsibleContent className="space-y-2">
                    {FACILITIES.slice(4).map((item) => (
                      <div key={item.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={item.id}
                          checked={filterState.selectedFacilities?.includes(item.id) || false}
                          onCheckedChange={(checked: boolean) => updateFacilities(item.id, checked)}
                        />
                        <Label htmlFor={item.id} className="text-xs text-muted-foreground">
                          {item.label}
                        </Label>
                      </div>
                    ))}
                  </CollapsibleContent>
                  <CollapsibleTrigger asChild>
                    <Button
                      variant="link"
                      className="flex items-center gap-1 px-0 py-0 h-auto w-fit text-[10px] text-root-primary-500 hover:underline"
                    >
                      {openFacilities ? 'Show Less' : 'Show More'}
                      {openFacilities ? (
                        <ChevronUp className="inline-block w-4 h-4" />
                      ) : (
                        <ChevronDown className="inline-block w-4 h-4" />
                      )}
                    </Button>
                  </CollapsibleTrigger>
                </div>
              </Collapsible>

              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-semibold text-[#565656]">Guests Rating</h3>
                <RadioGroup
                  value={filterState.guestRating || ''}
                  onValueChange={updateGuestRating}
                  className="flex flex-col"
                >
                  {GUEST_RATINGS.map((option) => (
                    <div key={option.id} className="flex items-center space-x-2">
                      <RadioGroupItem value={option.id} id={option.id} />
                      <Label htmlFor={option.id} className="text-xs text-muted-foreground">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-semibold text-[#565656]">Room Type</h3>
                <RadioGroup
                  value={filterState.roomType || ''}
                  onValueChange={updateRoomType}
                  className="flex flex-col"
                >
                  {ROOM_TYPES.map((option) => (
                    <div key={option.id} className="flex items-center space-x-2">
                      <RadioGroupItem value={option.id} id={option.id} />
                      <Label htmlFor={option.id} className="text-xs text-muted-foreground">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-semibold text-[#565656]">Floor</h3>
                <RadioGroup
                  value={filterState.floor || ''}
                  onValueChange={updateFloor}
                  className="flex flex-col"
                >
                  {FLOORS.map((floorNum) => (
                    <div key={floorNum} className="flex items-center space-x-1">
                      <RadioGroupItem value={floorNum} id={`floor-${floorNum}`} />
                      <Label
                        htmlFor={`floor-${floorNum}`}
                        className="text-xs text-muted-foreground"
                      >
                        Floor {floorNum}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 mt-10">
          <div className="p-4">
            {loading ? (
              <p className="text-center text-gray-500">Loading rooms...</p>
            ) : error ? (
              <p className="text-center text-red-500">{error}</p>
            ) : rooms.length === 0 ? (
              <p className="text-center text-gray-500">No rooms found matching your criteria.</p>
            ) : (
              <div className="space-y-4">
                {rooms.map((room) => (
                  <Card
                    key={room.room_id}
                    variant="horizontal"
                    imageUrl={
                      room.images?.[0]
                        ? `http://localhost:8000${room.images[0]}`
                        : '/placeholder.jpg'
                    }
                    name={room.name}
                    description={room.description}
                    price={room.price.toString()}
                    roomType={room.roomType}
                    roomLevel={room.roomLevel}
                    floor={room.floor}
                    maxPeople={room.max_people}
                    finalPrice={parseFloat(room.final_price)}
                    status={room.status}
                    amenities={room.amenities}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default HotelRoomFilter;
