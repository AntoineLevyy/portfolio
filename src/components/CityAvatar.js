import { useState } from 'react';
import { cities } from '../data/cities';

// One illustrated "me" per city (public/images/avatars/<city id>.png, transparent PNG).
// Until a city's file exists, the plain portrait stands in for it.
function AvatarFrame({ city, isActive }) {
  const [missing, setMissing] = useState(false);
  return (
    <figure
      className={`city-avatar-frame${isActive ? ' is-active' : ''}${missing ? ' is-fallback' : ''}`}
      aria-hidden={!isActive}
    >
      {missing ? (
        <img className="city-avatar-fallback" src="/images/portrait.jpg" alt="" />
      ) : (
        <img
          className="city-avatar-img"
          src={`/images/avatars/${city.id}.png`}
          alt={isActive ? city.avatarAlt : ''}
          onError={() => setMissing(true)}
        />
      )}
    </figure>
  );
}

function CityAvatar({ activeIndex }) {
  return (
    <div className="city-avatar">
      {cities.map((city, index) => (
        <AvatarFrame key={city.id} city={city} isActive={index === activeIndex} />
      ))}
    </div>
  );
}

export default CityAvatar;
