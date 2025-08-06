
Platform Mock:
jest.mock('react-native/Libraries/Utilities/Platform', () => ({
    OS: 'macos',
    select: () => null
}));

Linear-Gradient Mock:
jest.mock('react-native-linear-gradient', () => {
    return {
      __esModule: true,
      default: jest.fn((props) => {
        return props.children;
      }),
    };
 });

Formik Mock:
jest.mock('formik', () => ({
    Formik: ({ children }) => children({
        handleChange: jest.fn(),
        onChangeText: jest.fn(),
        values: {},
        isValid: true,
        setFieldValue: jest.fn(),
        errors: {}
      })
}));

Async Storage Mock:
jest.mock('@react-native-async-storage/async-storage', () => ({
    setItem: jest.fn(() => Promise.resolve()),
    getItem: jest.fn(() => Promise.resolve(null)), // Default to returning null
    removeItem: jest.fn(() => Promise.resolve()),
    clear: jest.fn(() => Promise.resolve()),
}));

RN-Swiper-flatlist Mock:
jest.mock("react-native-swiper-flatlist", () => ({
    SwiperFlatList: jest.fn(() => "MockedSwiperFlatList"),
 }));


RN-document-picker Mock:
jest.mock('react-native-document-picker', () => ({
    types: {
        allFiles: '.ics'
    },
    pick: jest.fn().mockImplementation(() => ({ name: "sample.png", url: "/test/", size: "image/png" }))
}))

RN-image-picker Mock:
jest.mock('react-native-image-picker', () => ({
    launchCamera: jest.fn(),
    launchImageLibrary: jest.fn(),
 }));

StorageProvider Mock:
jest.mock("../../framework/src/StorageProvider", () => {
    let store = {}
    return {
        set: function (key, value) {
            store[key] = value.toString();
        },
        get: function (key) {
            return store[key];
        },
        remove: function (key) {
            delete store[key];
        },
    };
  });

OR:
import { NativeModules } from 'react-native';
NativeModules.RNCAsyncStorage = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  mergeItem: jest.fn(),
  clear: jest.fn(),
  getAllKeys: jest.fn(),
  flushGetRequests: jest.fn(),
  multiGet: jest.fn(),
  multiSet: jest.fn(),
  multiRemove: jest.fn(),
  multiMerge: jest.fn(),
};



RN-Svg Mock:
jest.mock('react-native-svg', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    Svg: (props) => <View {...props} />,
    Circle: (props) => <View {...props} />,
    Rect: (props) => <View {...props} />,
    Path: (props) => <View {...props} />,
    Line: (props) => <View {...props} />,
    Text: (props) => <View {...props} />,
  };
});

RN-gifted-chart Mock:
jest.mock('react-native-gifted-charts', () => {
    const React = require('react');
    const { View } = require('react-native');
    return {
      BarChart: (props) => <View {...props} />,
    };
  });

RN-modal-datetime-picker Mock:
jest.mock('react-native-modal-datetime-picker',()=>{
  return {
    __esModule: true,
    default: jest.fn().mockImplementation(({ isVisible, onConfirm }) => {
      if (isVisible) {
        setTimeout(() => {
          onConfirm(new Date("3000-02-27")); 
        }, 0);
      }
      return null; 
    }),
  };
})

Netinfo Mock:
jest.mock('@react-native-community/netinfo', () => {
    return {
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      fetch: jest.fn(() => Promise.resolve({ isConnected: true })),
    };
});

Stripe Mock:
jest.mock('@stripe/stripe-react-native', () => {
  return {
    StripeProvider: jest.fn(({ children }) => children),
    CardForm: jest.fn(() => null),
    useStripe: jest.fn(() => ({
      initPaymentSheet: jest.fn().mockResolvedValue({ paymentOption: {} }),
      presentPaymentSheet: jest.fn().mockResolvedValue({}),
      confirmPayment: jest.fn().mockResolvedValue({}),
      retrievePaymentIntent: jest.fn().mockResolvedValue({}),
    })),
    createToken: jest.fn().mockResolvedValue({
      tokenId: 'test_token_id',
      card: {
        brand: 'visa',
        last4: '4242',
      },
    }),
  };
});

React native fast image Mock:
fast-image', () => {
  const React = require('react');
  const { Image } = require('react-native');

  const FastImageMock = (props) => <Image {...props} />;

  FastImageMock.resizeMode = {
    contain: 'contain',
    cover: 'cover',
    stretch: 'stretch',
    center: 'center',
  };

  FastImageMock.priority = {
    low: 'low',
    normal: 'normal',
    high: 'high',
  };

  FastImageMock.cacheControl = {
    immutable: 'immutable',
    web: 'web',
    cacheOnly: 'cacheOnly',
  };

  return FastImageMock;
});

React native Dimension Mock:
jest.mock('react-native/Libraries/Utilities/Dimensions', () => ({
  get: jest.fn().mockReturnValue({ width: 360, height: 700, scale: 2, fontScale: 1 }),
}));

//OR


jest.mock('react-native', () => {
  const RN = jest.requireActual('react-native');
  return {
    ...RN,
    Dimensions: {
      get: jest.fn().mockReturnValue({ width: 360, height: 700, scale: 2, fontScale: 1 }),
    },
  };
});


