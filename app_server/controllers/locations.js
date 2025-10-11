/* GET 'home' page */
const homelist = (req, res) => {
  res.render('locations-list', {
    title: 'Loc8r - find a place to work with wifi',
    pageHeader: {
      title: 'Loc8r',
      strapline: 'Find places to work with wifi near you!'
    },
    sidebar: "Looking for wifi and a seat? Loc8r helps you find places to work when out and about. Perhaps with coffee, cake or a pint? Let Loc8r help you find the place you're looking for.",
    locations: [
      {
        _id: '1',
        name: 'Starcups',
        address: '125 High Street, Reading, RG6 1PS',
        rating: 3,
        facilities: ['Hot drinks', 'Food', 'Premium wifi'],
        distance: '100m'
      },
      {
        _id: '2',
        name: 'Cafe Hero',
        address: '125 High Street, Reading, RG6 1PS',
        rating: 4,
        facilities: ['Hot drinks', 'Food', 'Premium wifi'],
        distance: '200m'
      },
      {
        _id: '3',
        name: 'Burger Queen',
        address: '125 High Street, Reading, RG6 1PS',
        rating: 2,
        facilities: ['Food', 'Premium wifi'],
        distance: '250m'
      }
    ]
  });
};

/* GET 'Location info' page */
const locationInfo = (req, res) => {
  const locationId = req.params.id;
  
  // Hardcoded locations data based on ID
  const locations = {
    '1': {
      name: 'Starcups',
      address: '125 High Street, Reading, RG6 1PS',
      rating: 3,
      facilities: ['Hot drinks', 'Food', 'Premium wifi'],
      coords: { lat: 51.455041, lng: -0.9690884 },
      openingTimes: [
        {
          days: 'Monday - Friday',
          opening: '7:00am',
          closing: '7:00pm',
          closed: false
        },
        {
          days: 'Saturday',
          opening: '8:00am',
          closing: '5:00pm',
          closed: false
        },
        {
          days: 'Sunday',
          closed: true
        }
      ],
      reviews: [
        {
          author: 'Simon Holmes',
          rating: 5,
          timestamp: '16 July 2013',
          reviewText: 'What a great place. I can\'t say enough good things about it.'
        },
        {
          author: 'Charlie Chaplin',
          rating: 3,
          timestamp: '16 June 2013',
          reviewText: 'It was okay. Coffee wasn\'t great, but the wifi was fast.'
        }
      ]
    },
    '2': {
      name: 'Cafe Hero',
      address: '125 High Street, Reading, RG6 1PS',
      rating: 4,
      facilities: ['Hot drinks', 'Food', 'Premium wifi'],
      coords: { lat: 51.455041, lng: -0.9690884 },
      openingTimes: [
        {
          days: 'Monday - Friday',
          opening: '6:00am',
          closing: '8:00pm',
          closed: false
        },
        {
          days: 'Saturday',
          opening: '7:00am',
          closing: '8:00pm',
          closed: false
        },
        {
          days: 'Sunday',
          opening: '8:00am',
          closing: '6:00pm',
          closed: false
        }
      ],
      reviews: [
        {
          author: 'John Smith',
          rating: 2,
          timestamp: '20 September 2013',
          reviewText: 'Food is okay but wifi is slow. Not great for working.'
        },
        {
          author: 'Jane Doe',
          rating: 4,
          timestamp: '12 August 2013',
          reviewText: 'Great coffee and excellent wifi. Perfect for working!'
        }
      ]
    },
    '3': {
      name: 'Burger Queen',
      address: '125 High Street, Reading, RG6 1PS',
      rating: 2,
      facilities: ['Food', 'Premium wifi'],
      coords: { lat: 51.455041, lng: -0.9690884 },
      openingTimes: [
        {
          days: 'Monday - Sunday',
          opening: '11:00am',
          closing: '10:00pm',
          closed: false
        }
      ],
      reviews: [
        {
          author: 'John Smith',
          rating: 2,
          timestamp: '20 September 2013',
          reviewText: 'Food is okay but wifi is slow. Not great for working.'
        },
        {
          author: 'Jane Doe',
          rating: 4,
          timestamp: '12 August 2013',
          reviewText: 'Great coffee and excellent wifi. Perfect for working!'
        }
      ]
    }
  };
  
  const location = locations[locationId];
  
  if (!location) {
    res.render('generic-text', {
      title: 'Location not found',
      content: 'Sorry, we don\'t have details for this location.'
    });
    return;
  }
  
  res.render('location-info', {
    title: location.name,
    locationId: locationId,
    location: location
  });
};

/* GET 'Add review' page */
const addReview = (req, res) => {
  const locationId = req.params.id;
  
  // Use the same locations data as locationInfo function
  const locations = {
    '1': {
      name: 'Starcups',
      address: '125 High Street, Reading, RG6 1PS',
      rating: 3,
      facilities: ['Hot drinks', 'Food', 'Premium wifi']
    },
    '2': {
      name: 'Cafe Hero',
      address: '125 High Street, Reading, RG6 1PS',
      rating: 4,
      facilities: ['Hot drinks', 'Food', 'Premium wifi']
    },
    '3': {
      name: 'Burger Queen',
      address: '125 High Street, Reading, RG6 1PS',
      rating: 2,
      facilities: ['Food', 'Premium wifi']
    }
  };
  
  const location = locations[locationId];
  
  if (!location) {
    res.render('generic-text', {
      title: 'Location not found',
      content: `Sorry, we don't have details for location ID: ${locationId}. Available locations: 1, 2, 3`
    });
    return;
  }
  
  res.render('location-review-form', { 
    title: `Add review - ${location.name}`,
    locationId: locationId,
    location: location,
    error: null
  });
};

/* POST 'Add review' page */
const doAddReview = (req, res) => {
  const locationId = req.params.id;
  const { name, rating, review } = req.body;
  
  // Validation
  if (!name || !rating || !review) {
    // Re-render form with error message
    const locations = {
      '1': { name: 'Starcups' },
      '2': { name: 'Cafe Hero' },
      '3': { name: 'Burger Queen' }
    };
    
    const location = locations[locationId];
    
    res.render('location-review-form', {
      title: `Add review - ${location ? location.name : 'Location'}`,
      locationId: locationId,
      location: location || { name: 'Unknown Location' },
      error: 'All fields are required, please try again'
    });
    return;
  }
  
  // For now, just redirect back to the location page
  // In a real app, this would save to database
  console.log('Review submitted:', { locationId, name, rating, review });
  res.redirect(`/location/${locationId}`);
};

module.exports = {
  homelist,
  locationInfo,
  addReview,
  doAddReview
};
