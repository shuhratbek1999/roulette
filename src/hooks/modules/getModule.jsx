import { useGet } from "../index";

const Get = ({
  children,
  name,
  url,
  onSuccess,
  onError,
  dataKey = "results",
  queryOptions,
  params = {},
  page = 1,
  limit = 6,
}) => {
  // page va limit parentdan kelgan bo‘lsa, shu qiymatlar ishlatiladi
  const queryParams = { ...params, page, limit };

  const data = useGet({
    name,
    url,
    onSuccess,
    onError,
    queryOptions,
    params: queryParams,
  });

  let items = [];
  const raw = data?.data;

  if (Array.isArray(raw)) {
    items = raw;
  } else if (Array.isArray(raw?.[dataKey])) {
    items = raw[dataKey];
  } else if (raw?.[dataKey]) {
    items = [raw[dataKey]];
  } else if (Array.isArray(raw?.result)) {
    items = raw.result;
  }

  const meta = {
    offset: data?.data?.meta?.offset ?? page,
    limit: data?.data?.meta?.limit ?? limit,
    total: Math.floor(data?.data?.meta?.total ?? items.length),
  };

  const isLoading = !!data?.isLoading;

  return children({
    items,
    meta,
    isDataLoading: isLoading && items.length === 0,
    isDataEmpty: !isLoading && items.length === 0,
    isDataSuccess: !isLoading && items.length > 0,
    queryOption: data,
    ...data,
    raw,
  });
};

export default Get;








// import { useGet } from "../index";

// const Get = ({
//   children,
//   name,
//   url,
//   onSuccess,
//   onError,
//   dataKey = "results",
//   queryOptions,
//   params,
// }) => {
//   const data = useGet({
//     name,
//     url,
//     onSuccess,
//     onError,
//     queryOptions,
//     params,
//   });

//   let items = [];

//   const raw = data?.data;

//   if (Array.isArray(raw)) {
//     items = raw;
//   } else if (Array.isArray(raw?.[dataKey])) {
//     items = raw[dataKey];
//   } else if (raw?.[dataKey]) {
//     items = [raw[dataKey]];
//   } else if (Array.isArray(raw?.result)) {
//     items = raw.result;
//   }

//   const meta = {
//     offset: data?.data?.meta?.offset ?? 1,
//     limit: data?.data?.meta?.limit ?? 1,
//     total: data?.data?.meta?.total ?? 1,
//   };

//   const isLoading = !!data?.isLoading;

//   return children({
//     items,
//     meta,
//     isDataLoading: isLoading && items.length === 0,
//     isDataEmpty: !isLoading && items.length === 0,
//     isDataSuccess: !isLoading && items.length > 0,
//     queryOption: data,
//     ...data,
//     raw,
//   });
// };

// export default Get;










// import { useGet } from "../index";

// const Get = ({
//   children,
//   name,
//   url,
//   onSuccess,
//   onError,
//   dataKey = "results",
//   queryOptions,
//   params,
// }) => {
//   const data = useGet({
//     name,
//     url,
//     onSuccess,
//     onError,
//     queryOptions,
//     params,
//   });

//   const items = data?.data?.[dataKey] ?? [];

//   const meta = {
//     offset: data?.data?.meta?.offset ?? 1,
//     limit: data?.data?.meta?.limit ?? 1,
//     total: data?.data?.meta?.total ?? 1,
//   };

//   const isLoading = !!data?.isLoading;

//   return children({
//     items,
//     meta,
//     isDataLoading: isLoading && items.length === 0,
//     isDataEmpty: !isLoading && items.length === 0,
//     isDataSuccess: !isLoading && items.length > 0,
//     queryOption: data,
//     ...data,
//   });
// };

// export default Get;
