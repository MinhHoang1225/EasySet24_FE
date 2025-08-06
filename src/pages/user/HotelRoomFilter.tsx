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
import { ChevronDown, ChevronUp} from 'lucide-react';
import SearchBar from '@/components/common/SearchBar';
import useRoomFilter from '@/hooks/useFilter';
import { useFilterOptions } from '@/hooks/useFilterOptions';
import { useFavoriteRoom } from '@/hooks/useFilter';
import { GUEST_RATINGS } from '@/constants/rooms';
import  Pagination  from '@/components/ui/pagination';
import Loading from '@/components/common/Loading';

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
  } = useRoomFilter();
  const { handleAdd, popupRoomId, handleDelete } = useFavoriteRoom();

  const { filterOptions, loading: filterLoading, error: filterError } = useFilterOptions();
  const navigate = useNavigate();

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value) || 0;
    updateMinPrice(value);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value) || 1000;
    updateMaxPrice(value);
  };
// truyền param cho RoomDetail
  const location = useLocation();

  const handleCardClick = (roomId: number) => {
    const currentQueryString = location.search || '';
    console.log('Navigate to:', `/rooms/${roomId}${currentQueryString}`);
    navigate(`/rooms/${roomId}${currentQueryString}`);
  };

  return (
    <>
      <SearchBar onSearch={handleSearch} loading={roomsLoading} error={roomsError} />

      <div className="flex gap-12">
        <div className="w-[280px] flex-shrink-0 ml-7">
          <div className="p-4">
            <h2 className="mb-4 text-2xl font-semibold text-[#565656]">Filter By</h2>

            {filterError && <p className="mb-4 text-red-500">{filterError}</p>}
            {filterLoading && <p className="mb-4 text-gray-500">Loading filters...</p>}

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
                  {filterOptions?.amenities?.slice(0, 4).map((item) => (
                    <div key={item.amenity_id} className="flex items-center space-x-2">
                      <Checkbox
                        id={item.amenity_id.toString()}
                        checked={filterState.selectedFacilities?.includes(item.amenity_id) || false}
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
                  )) || <p className="text-xs text-gray-500">No facilities available</p>}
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
                    )) || (
                      <p className="text-xs text-gray-500">No additional facilities available</p>
                    )}
                  </CollapsibleContent>
                  <CollapsibleTrigger asChild>
                    <Button
                      variant="link"
                      className="flex items-center gap-1 px-0 py-0 h-auto w-fit text-[10px] text-root-primary-500 hover:underline"
                      disabled={filterLoading}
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
                  value={filterState.floor?.toString() || ''}
                  onValueChange={(value) => updateFloor(value ? Number(value) : undefined)}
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
            {roomsLoading ? (
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, index) => (
                  <Loading
                    key={index}
                    variant="card"
                    cardVariant="horizontal"
                    size="md"
                    className="w-full"
                  />
                ))}
              </div>
            ) : roomsError ? (
              <p className="text-center text-red-500">{roomsError}</p>
            ) : rooms.length === 0 ? (
              <p className="text-center text-gray-500">No rooms found matching your criteria.</p>
            ) : (
              <div className="space-y-4">
                {rooms.map((room) => (
                  <div key={room.room_id} className="relative">
                    {popupRoomId === room.room_id && (
                      <div className="absolute top-12 right-[640px] bg-white p-2 rounded z-20 shadow-lg animate-fade-in flex flex-col items-center text-center">
                        <div className="text-black text-xs font-bold mb-1">
                          Added to favorites
                        </div>
                        <Button
                          className="w-36 h-8 text-xs font-normal bg-root-primary-500 text-white hover:bg-root-primary-400 rounded-sm"
                          onClick={() => navigate('/user/favouriteRooms')}
                        >
                          View favorites →
                        </Button>
                      </div>
                    )}
                    <Card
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
                      deal={room.deal}
                      amenities={room.amenities}
                      roomId={room.room_id}
                      onClick={() => handleCardClick(room.room_id)}
                      onAdd={async () => handleAdd(room.room_id)}
                      onRemove={async () => handleDelete(room.room_id)}
                      className="cursor-pointer"
                    />
                  </div>
                ))}
                {/* Phân trang */}
                <Pagination
                  currentPage={pagination.currentPage}
                  totalPages={pagination.totalPages}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default HotelRoomFilter;
