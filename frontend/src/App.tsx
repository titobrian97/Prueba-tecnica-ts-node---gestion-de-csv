import { useState } from "react";
import "./App.css";
import { toast } from "sonner";
import { type Data, type AppStatusType } from "./types";
import { Search } from "./Search.js";
import { SendCsv } from "./Services/useGetApiData.js";

export const APP_STATUS = {
  IDLE: "idle",
  ERROR: "error",
  READY_UPLOAD: "ready_upload",
  UPLOADING: "uploading",
  READY_USAGE: "ready_usage",
} as const;

const ButtonText = {
  READY_UPLOAD: "Subir Archivo",
  UPLOADING: "Cargando",
};

function App() {
 

  const [appStatus, setAppStatus] = useState<AppStatusType>(APP_STATUS.IDLE);
  const [file, setFile] = useState<File | null>(null);
  const [data, setData] = useState<Data>();
  const [error, setError] = useState<string | null>(null);

  const showButton =
    appStatus === APP_STATUS.READY_UPLOAD || appStatus === APP_STATUS.UPLOADING;

  const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const [file] = event.target.files ?? [];
    setFile(file);
    setAppStatus(APP_STATUS.READY_UPLOAD);
  };

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (appStatus != APP_STATUS.READY_UPLOAD || !file) return;

    setAppStatus(APP_STATUS.UPLOADING);

    const [data, error] = await SendCsv(file);
    if (error) {
      console.log(data);
      setAppStatus(APP_STATUS.ERROR);
      toast.error(error.message);
      return;
    }

    if (data != undefined && data.data.length == 0) {
      console.log("entro al error");
      setAppStatus(APP_STATUS.ERROR);
      setError(data.message);
    } else {
      setData(data?.data);
      toast.success(data?.message);
      setAppStatus(APP_STATUS.READY_USAGE);
    }
  };

  return (
    <>
      <div>
        <h1>CSV MANAGE</h1>
      </div>

      {appStatus != APP_STATUS.READY_USAGE && (
        <form onSubmit={handleSubmit}>
          <label>
            <input
              onChange={handleFile}
              name="file"
              type="file"
              accept=".csv"
              lang="es"
              disabled={appStatus === APP_STATUS.UPLOADING}
            ></input>
          </label>

          {showButton && (
            <button disabled={appStatus === APP_STATUS.UPLOADING}>
              {appStatus === APP_STATUS.READY_UPLOAD
                ? ButtonText.READY_UPLOAD
                : ButtonText.UPLOADING}
            </button>
          )}
        </form>
      )}
      {appStatus === APP_STATUS.READY_USAGE && (
        <Search dataCsv={data} setAppStatus={setAppStatus} />
      )}
    </>
  );
}

export default App;
