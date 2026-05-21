import { useState } from 'react'
import reactLogo from '../assets/react.svg'

function UserCard({ name, role, avatarUrl, isOnline=false }) {
 
 return (
 <>
 <div>
    <h2>{name}</h2>
    <p>Rola: {role}</p>
    <img src={avatarUrl} />
    <p>Status: {isOnline ? 'Online' : 'Offline'}</p>
 </div>
 </>
 
 );
}
 
export default UserCard;