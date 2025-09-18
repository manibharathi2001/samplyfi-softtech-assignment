import React from 'react';

const UserCard = ({ user, avatarUrl }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 m-4 max-w-sm">
      <div className="flex flex-col items-center mb-4">
        <div className="w-24 h-24 rounded-full bg-gray-200 mb-4 overflow-hidden">
          <img 
            src={avatarUrl} 
            alt={`${user.name} avatar`}
            className=""
          />
        </div>
        <h1 className="text-xl font-bold text-gray-800">{user.name}</h1>
      </div>
      
      <div className="space-y-2 text-sm text-gray-600">
        <div>
          <p className="font-bold">Email: {user.email}</p> 
        </div>
        <div>
          <p className="font-bold">Phone: {user.phone}</p> 
        </div>
        <div>
          <p className="font-bold">Company: {user.company.name}</p> 
        </div>
        <div>
          <p className="font-bold">Website: {user.website}</p> 
        </div>
        <div>
          <p className="font-bold">Address: {user.address.street}, {user.address.suite}, {user.address.city}, {user.address.zipcode}</p>
        </div>
      </div>
    </div>
  );
};

export default UserCard;