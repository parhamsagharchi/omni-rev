import { isRouteErrorResponse, useRouteError } from 'react-router-dom';

import Image404 from '@/assets/images/image-404.png';

interface IProps {
  type?: 404;
}
function ErrorComponent(props: IProps) {
  const error = useRouteError();
  let errorMessage: any;

  // console.error(error);
  if (isRouteErrorResponse(error)) {
    // error is type `ErrorResponse`
    errorMessage = error?.data?.error?.message || error.statusText;
  } else if (error instanceof Error) {
    errorMessage = error.message;
  } else if (typeof error === 'string') {
    errorMessage = error;
  } else if (props.type) {
    errorMessage = <h3 className="text-headline-4">{String(props.type)}</h3>;
  } else {
    errorMessage = 'Unknown error';
  }

  return (
    <div>
      <div className="h-[50vh] flex justify-center items-center">
        <div className="max-w-lg text-center flex justify-center flex-col">
          <h2 className="text-2xl pb-2 flex items-center justify-center">
            <img className="w-32" src={Image404} />
          </h2>
          <div className="border-t-2 rounded-sm p-3 bg-yellow-100 min-w-80">{errorMessage || ''}</div>
          <div className="mt-5">
            <p className="text-sm">Visit detail in Console</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ErrorComponent;
