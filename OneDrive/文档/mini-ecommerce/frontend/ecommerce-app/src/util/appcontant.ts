export class AppConstants {
  public static readonly API_BASE_URL = 'http://localhost:8080/api';
  public static readonly USER_API = AppConstants.API_BASE_URL + '/users';
  public static readonly PRODUCT_API = AppConstants.API_BASE_URL + '/products';
  public static readonly CART_API = AppConstants.API_BASE_URL + '/cart';
  public static readonly ORDER_API = AppConstants.API_BASE_URL + '/orders';

  // Local Storage Keys
  public static readonly USER_KEY = 'currentUser';
  public static readonly TOKEN_KEY = 'authToken';
  public static readonly CART_KEY = 'cart';
}
