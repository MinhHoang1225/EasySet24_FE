import * as React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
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
import { useFilterOptions } from '@/hooks/useFilterOptions';
import { useFavoriteRoom } from '@/hooks/useFilter';
import { GUEST_RATINGS } from '@/constants/rooms';
import Pagination from '@/components/ui/pagination';
import Loading from '@/components/common/Loading';
import { API_URL } from '@/lib/axios';

const HotelRoomFilter = () => {
  const {
    filterState,
    rooms,
    pagination,
    handlePageChange,
    loading: roomsLoading,
    error: roomsError,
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
    maxPrice,
    step,
  } = useRoomFilter();

  const { handleAdd, popupRoomId, handleDelete } = useFavoriteRoom();

  const { filterOptions, loading: filterLoading, error: filterError } = useFilterOptions();
  const navigate = useNavigate();

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value) || 0;
    const roundedValue = Math.round(value / step) * step;
    updateMinPrice(roundedValue);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value) || filterState.range[1];
    const roundedValue = Math.round(value / step) * step;
    updateMaxPrice(Math.min(roundedValue, maxPrice));
  };

  const location = useLocation();

  const handleCardClick = (roomId: number) => {
    const currentQueryString = location.search || '';
    console.log('Navigate to:', `/rooms/${roomId}${currentQueryString}`);
    navigate(`/rooms/${roomId}${currentQueryString}`);
  };

  return (
    <>
      <div className="flex flex-col items-center">
        <SearchBar onSearch={handleSearch} loading={roomsLoading} error={roomsError} />

        <div className="flex gap-12">
          <div className="w-[280px] flex-shrink-0 ml-7">
            <div className="">
              <h2 className="mb-4 text-2xl font-semibold text-[#565656]">Filter by</h2>

              {filterError && <p className="mb-4 text-red-500">{filterError}</p>}
              {filterLoading && <p className="mb-4 text-gray-500">Loading filters...</p>}

              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-7">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-primary">Your nightly budget</p>
                  </div>

                  <Slider
                    value={filterState.range}
                    onValueChange={updateRange}
                    min={0}
                    max={maxPrice}
                    step={step}
                    className="w-[226px] [&_.relative]:transition-none [&_[role=slider]]:transition-none"
                    disabled={filterLoading}
                  />

                  <div className="flex space-x-2 text-muted-foreground">
                    <Input
                      type="number"
                      id="minPrice"
                      value={filterState.range[0]}
                      onChange={handleMinChange}
                      placeholder="Min price $"
                      className="w-[109px] placeholder:text-xs text-xs placeholder:text-[#A6A6A6]"
                      min={0}
                      max={filterState.range[1]}
                      step={step}
                      disabled={filterLoading}
                    />
                    <Input
                      type="number"
                      id="maxPrice"
                      value={filterState.range[1]}
                      onChange={handleMaxChange}
                      placeholder="Max price $"
                      className="w-[109px] placeholder:text-xs text-xs placeholder:text-[#A6A6A6]"
                      min={filterState.range[0]}
                      max={maxPrice}
                      step={step}
                      disabled={filterLoading}
                    />
                  </div>
                </div>

                <Collapsible open={openFacilities} onOpenChange={setOpenFacilities}>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg font-semibold text-[#565656]">Room amenities</h3>
                    {filterOptions?.amenities?.slice(0, 4).map((item) => (
                      <div key={item.amenity_id} className="flex items-center space-x-2">
                        <Checkbox
                          id={item.amenity_id.toString()}
                          checked={
                            filterState.selectedFacilities?.includes(item.amenity_id) || false
                          }
                          onCheckedChange={(checked: boolean) =>
                            updateFacilities(item.amenity_id, checked)
                          }
                          disabled={filterLoading}
                        />
                        <Label
                          htmlFor={item.amenity_id.toString()}
                          className="text-xs text-muted-foreground"
                        >
                          {item.name}
                        </Label>
                      </div>
                    )) || <p className="text-xs text-gray-500">No amenities available</p>}
                    <CollapsibleContent className="space-y-2">
                      {filterOptions?.amenities?.slice(4).map((item) => (
                        <div key={item.amenity_id} className="flex items-center space-x-2">
                          <Checkbox
                            id={item.amenity_id.toString()}
                            checked={
                              filterState.selectedFacilities?.includes(item.amenity_id) || false
                            }
                            onCheckedChange={(checked: boolean) =>
                              updateFacilities(item.amenity_id, checked)
                            }
                            disabled={filterLoading}
                          />
                          <Label
                            htmlFor={item.amenity_id.toString()}
                            className="text-xs text-muted-foreground"
                          >
                            {item.name}
                          </Label>
                        </div>
                      )) || <p className="text-xs text-gray-500">No additional amenities</p>}
                    </CollapsibleContent>
                    <CollapsibleTrigger asChild>
                      <Button
                        variant="link"
                        className="flex items-center gap-1 px-0 py-0 h-auto w-fit text-[10px] text-root-primary-500 hover:underline"
                        disabled={filterLoading}
                      >
                        {openFacilities ? 'Show less' : 'Show more'}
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
                  <h3 className="text-lg font-semibold text-[#565656]">Guest ratings</h3>
                  <RadioGroup
                    value={filterState.guestRating?.toString() || ''}
                    onValueChange={(value) => updateGuestRating(Number(value))}
                    className="flex flex-col"
                    disabled={filterLoading}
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
                  <h3 className="text-lg font-semibold text-[#565656]">Floor</h3>
                  <RadioGroup
                    value={filterState.floor?.toString() ?? 'all'}
                    onValueChange={(value) =>
                      updateFloor(value === 'all' ? undefined : Number(value))
                    }
                    className="flex flex-col"
                    disabled={filterLoading}
                  >
                    {filterOptions?.floors?.map((floor) => (
                      <div key={floor.floor_id} className="flex items-center space-x-1">
                        <RadioGroupItem
                          value={floor.floor_id.toString()}
                          id={`floor-${floor.floor_id}`}
                        />
                        <Label
                          htmlFor={`floor-${floor.floor_id}`}
                          className="text-xs text-muted-foreground"
                        >
                          {floor.name}
                        </Label>
                      </div>
                    )) || <p className="text-xs text-gray-500">No floors available</p>}
                  </RadioGroup>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <div className="p-4">
              {roomsLoading && (
                <div className="mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <div className="w-4 h-4 border-2 border-gray-300 rounded-full border-t-blue-500 animate-spin"></div>
                    Loading...
                  </div>
                </div>
              )}

              {roomsError ? (
                <p className="text-center text-red-500">{roomsError}</p>
              ) : rooms.length === 0 && !roomsLoading ? (
                <p className="text-center text-gray-500">No rooms found matching your criteria.</p>
              ) : (
                <div className="space-y-4">
                  {roomsLoading && rooms.length === 0
                    ? Array.from({ length: 3 }).map((_, index) => (
                        <Loading
                          key={index}
                          variant="card"
                          cardVariant="horizontal"
                          size="md"
                          className="w-full"
                        />
                      ))
                    : rooms.map((room) => (
                        <div key={room.room_id} className="relative">
                          {popupRoomId === room.room_id && (
                            <div className="absolute top-12 right-[695px] bg-white p-2 rounded z-20 shadow-lg animate-fade-in flex flex-col items-center text-center">
                              <div className="mb-1 text-xs font-bold text-black">
                                Added to favorites
                              </div>
                              <Button
                                className="h-8 text-xs font-normal text-white rounded-sm w-36 bg-root-primary-500 hover:bg-root-primary-400"
                                onClick={() => navigate('/user/favouriteRooms')}
                              >
                                View favorites list →
                              </Button>
                            </div>
                          )}
                          <Card
                            variant="horizontal"
                            imageUrl={
                              room.images?.[0] ? `${API_URL}${room.images[0]}` : '/placeholder.jpg'
                            }
                            name={room.name}
                            description={room.description}
                            price={room.price.toString()}
                            roomType={room.roomType}
                            roomLevel={room.roomLevel}
                            floor={room.floor}
                            maxPeople={room.max_people}
                            finalPrice={parseFloat(room.final_price)}
                            deal={room.deal}
                            amenities={room.amenities}
                            roomId={room.room_id}
                            rating={room.rating}
                            onClick={() => handleCardClick(room.room_id)}
                            onAdd={async () => handleAdd(room.room_id.toString())}
                            onRemove={async () => handleDelete(room.room_id.toString())}
                            className="cursor-pointer"
                          />
                        </div>
                      ))}
                  {rooms.length > 0 && (
                    <Pagination
                      currentPage={pagination.currentPage}
                      totalPages={pagination.totalPages}
                      onPageChange={handlePageChange}
                    />
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HotelRoomFilter;
