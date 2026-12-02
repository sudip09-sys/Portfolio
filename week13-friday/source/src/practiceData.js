export const sampleProducts = [
  {
    id: '42', name: 'Monitor III headphones', label: 'Audio', symbol: 'M',
    reviews: [
      { id: '7', rating: 5, title: 'Sound for the commute', body: 'The sample review focuses on noise cancellation and comfort.' },
      { id: '12', rating: 4, title: 'Long editing sessions', body: 'This sample compares listening comfort during video editing.' },
    ],
  },
  {
    id: '108', name: 'Studio keyboard', label: 'Desk gear', symbol: 'K',
    reviews: [
      { id: '3', rating: 4, title: 'A quieter desk', body: 'This sample describes how the keys feel during long coding sessions.' },
      { id: '8', rating: 5, title: 'Shortcut workflow', body: 'This sample focuses on using shortcuts while editing.' },
    ],
  },
  {
    id: '256', name: 'Portable SSD', label: 'Storage', symbol: 'S',
    reviews: [
      { id: '5', rating: 5, title: 'Taking projects along', body: 'This sample explains organizing video and code files on portable storage.' },
      { id: '9', rating: 4, title: 'Backups on the go', body: 'This sample describes a second copy of important project files.' },
    ],
  },
];

export const reviewPath = (productId, reviewId) => '/products/' + productId + '/reviews/' + reviewId;

