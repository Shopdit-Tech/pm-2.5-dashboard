/**
 * Google Maps JavaScript API options, shared by every map in the app.
 * google-map-react loads the API itself, so don't also add a <script> tag for it.
 *
 * This key is sent to the browser, so it is public by design. Protect it with
 * HTTP referrer and API restrictions in Google Cloud Console.
 */
export const GOOGLE_MAPS_BOOTSTRAP = {
  key: 'AIzaSyDIu7-Mh0mz6DtC00-fjSqp2eRgU6OMGbU',
  language: 'th',
  libraries: ['places'],
};
