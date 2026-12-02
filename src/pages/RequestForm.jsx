import React, { useEffect } from 'react';

const savedToken = localStorage.getItem('token');

const formData = {
  idVolunteer: 11,
  name: 'oprava radia',
  category: 'elektronika',
  description: 'nefunguje napajeni',
  picture: '-',
  email: '-',
  phone: '111 222 333'
};

function RequestForm() {

  useEffect(() => {
    const createRequest = async () => {
      try {
        const response = await fetch(`http://localhost:5000/repairRequests/createRequest`, {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${savedToken}`
          },
          body: JSON.stringify(formData)
        });

        const data = await response.json();
        console.log(data);
      } catch (error) {
        console.error('Error creating request:', error);
      }
    };

    createRequest();
  }, []);

}

export default RequestForm;