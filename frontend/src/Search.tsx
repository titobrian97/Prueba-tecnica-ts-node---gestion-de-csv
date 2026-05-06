import React, { useState, useEffect, type SetStateAction } from "react";
import { type Data, type AppStatusType } from "./types";
import { useSearch } from "./Services/useGetApiData";
import { toast } from "sonner";
import { APP_STATUS } from "./App";
import { useDebounce } from "use-debounce";

export const Search = ({
  dataCsv,
  setAppStatus,
}: {
  dataCsv: Data;
  setAppStatus: React.Dispatch<SetStateAction<AppStatusType>>;
}) => {
  const [data, setData] = useState<Data>(dataCsv);
  const [search, SetSearch] = useState("");

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    SetSearch(event.target.value);
  };

  const [searchDebounced] = useDebounce(search, 300);

  useEffect(() => {
    if (searchDebounced === "") return;
    useSearch({ searchParam: searchDebounced }).then((res) => {
      const [data, error] = res;
      if (error) {
        console.log(data);
        //setAppStatus(APP_STATUS.ERROR);
        //toast.error(error.message);
        return;
      }

      if (data) {
        setData(data?.data);
        //toast.success(data?.message);
        //setAppStatus(APP_STATUS.READY_USAGE);
      }
    });
  }, [searchDebounced]);

  return (
    <>
      <form>
        <label htmlFor="search">Busqueda</label>
        <input
          name="search"
          type="search"
          onChange={handleSearch}
          placeholder="Inserte su letra"
        ></input>
      </form>
      <div>
        <ul>
          {data?.map((user) => (
            <li key={user.id}>
              <article>
                {Object.entries(user).map(([key, value]) => (
                  <p key={key}>
                    <span> {key.toUpperCase()}: </span>
                    <span>{value} ||</span>
                  </p>
                ))}
              </article>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};
