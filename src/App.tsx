import { Provider } from "react-redux";
import { persistor, store } from "./stores";
import { router } from "./router";
import { RouterProvider } from "react-router-dom";
import { Suspense } from "react";
import { Spinner } from "./components/spinner";
import { PersistGate } from "redux-persist/integration/react";

function App() {
  return (
    <Suspense fallback={<Spinner />}>
      <Provider store={store}>
        <PersistGate persistor={persistor} loading={<Spinner />}>
          <RouterProvider router={router} />
        </PersistGate>
      </Provider>
    </Suspense>
  );
}

export default App;
