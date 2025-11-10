import React, { useState } from 'react';

function SubscribeButton() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <button onClick={() => setSubscribed(!subscribed)}>
      {subscribed ? 'Unsubscribe' : 'Subscribe'}
    </button>
  );
}

export default SubscribeButton;