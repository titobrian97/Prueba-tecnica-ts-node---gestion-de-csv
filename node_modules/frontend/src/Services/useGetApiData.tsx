import { type ApiResponse } from "../types";

export const SendCsv = async (
  file: File,
): Promise<[Data?: ApiResponse, Error?]> => {
  const formData = new FormData();
  if (file) formData.append("file", file);
  const request = {
    method: "POST",
    body: formData,
  };

  const [data, error] = await fetch("http://localhost:3000/api/files", request)
    .then((res) => res.json())
    .then((data) => {
      console.log(data);

      return [data];
    })
    .catch((e) => {
      console.log(e);
      return [, e];
    });

  return [data, error];
};

export const useSearch = async ({ searchParam }: { searchParam: string }) => {
  console.log({ searchParam });
  const [data, error] = await fetch(
    `http://localhost:3000/api/users?q=${searchParam}`,
  )
    .then((res) => res.json())
    .then((data) => {
      console.log(data);

      return [data];
    })
    .catch((e) => {
      console.log(e);
      return [e];
    });

  return [data, error];
};
