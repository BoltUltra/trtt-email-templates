
interface CardDetailsProps {
  device: string;
  location: string;
  time: string;
  address?: string;
  deviceName?: string;
}

export default function CardDetails({ device, location, time, address, deviceName }: CardDetailsProps) {
  return (
    <div className="w-full px-6">
    <div className="bg-[#F2F2F2] rounded-xl p-4 px-6 mb-6 text-left">
      <div className="flex items-center mb-2">
        <span className="font-semibold text-gray-800 mr-2">Device:</span>
        <span className="text-gray-600">{device}</span>
      </div>
      <div className="flex items-center mb-2">
        <span className="font-semibold text-gray-800 mr-2">Location:</span>
        <span className="text-gray-600">{location}</span>
      </div>
      <div className="flex items-center mb-2">
        <span className="font-semibold text-gray-800 mr-2">Time:</span>
        <span className="text-gray-600">{time}</span>
      </div>
      {address && (
        <div className="flex items-center mb-2">
          <span className="font-semibold text-gray-800 mr-2">IP Address:</span>
          <span className="text-gray-600">{address}</span>
        </div>
      )}
      {deviceName && (
        <div className="flex items-center mb-2">
          <span className="font-semibold text-gray-800 mr-2">Device Name:</span>
          <span className="text-gray-600">{deviceName}</span>
        </div>
      )}
    </div>
    </div>
  );
}
