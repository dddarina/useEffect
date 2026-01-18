import React, { useEffect, useState } from 'react';
import { DetailsProps, UserDetails } from '../types/types';
import { useFetch } from '../hooks/useFetch';
import { useAvatar } from '../hooks/useAvatar';
import LoadingSpinner from './LoadingSpinner';

const Details: React.FC<DetailsProps> = ({ info }) => {
  const [prevUserId, setPrevUserId] = useState<number | null>(null);
  const [userName, setUserName] = useState<string>('');
  const [userAvatar, setUserAvatar] = useState<string | undefined>(undefined);
  
  const url = info && prevUserId !== info.id 
    ? `https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/${info.id}.json`
    : null;
  
  const { data: userDetails, loading, error } = useFetch<UserDetails>(url);
  
  const { avatar, handleError } = useAvatar(userName, userAvatar);

  useEffect(() => {
    if (info) {
      setPrevUserId(info.id);
    }
  }, [info]);

  useEffect(() => {
    if (userDetails) {
      setUserName(userDetails.name || '');
      setUserAvatar(userDetails.avatar);
    } else {
      setUserName('');
      setUserAvatar(undefined);
    }
  }, [userDetails]);

  if (!info) {
    return (
      <div className="details-container">
        <h2 className="details-title">User Details</h2>
        <div className="empty-state">
          <div className="empty-state-icon">👤</div>
          <p className="empty-state-text">Select a user to see details</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="details-container">
        <h2 className="details-title">User Details</h2>
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="details-container">
        <h2 className="details-title">User Details</h2>
        <div className="error-state">
          <p className="error-state-title">Error loading user details</p>
          <p className="error-state-message">{error}</p>
          <button 
            className="retry-button"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!userDetails) {
    return (
      <div className="details-container">
        <h2 className="details-title">User Details</h2>
        <div className="empty-state">
          <p className="empty-state-text">No details available for this user</p>
        </div>
      </div>
    );
  }

  return (
    <div className="details-container">
      <h2 className="details-title">User Details</h2>
      <div className="user-card">
        <div className="user-header">
          {avatar ? (
            <img
              src={avatar}
              alt={`${userDetails.name}'s avatar`}
              className="user-avatar"
              onError={handleError}
              loading="lazy"
            />
          ) : (
            <div className="user-avatar-placeholder">
              <div className="placeholder-icon">👤</div>
            </div>
          )}
          <h3 className="user-name">{userDetails.name}</h3>
        </div>
        <div className="user-details">
          <div className="detail-row">
            <span className="detail-label">City:</span>
            <span className="detail-value">
              {userDetails.details?.city || 'Not specified'}
            </span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Company:</span>
            <span className="detail-value">
              {userDetails.details?.company || 'Not specified'}
            </span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Position:</span>
            <span className="detail-value">
              {userDetails.details?.position || 'Not specified'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;