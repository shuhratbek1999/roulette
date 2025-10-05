import qs from "qs";

export default function queryBuilder(
    url,
    params
    // {
    //     fields = [],
    //     include = "",
    //     append = "",
    //     limit = 0,
    //     sort = "",
    //     filter = {},
    //     offset = 1,
    //     extra = {},
    // } = {}
) {
    // const params = {};

    // if (fields.length) params.fields = fields;
    // if (include) params.include = include;
    // if (append) params.append = append;
    // if (limit > 0) params.limit = limit;
    // if (sort) params.sort = sort;
    // if (offset && offset > 1) params.offset = offset;

    // if (Object.keys(filter).length) {
    //     params.filter = filter;
    // }

    // if (Object.keys(extra).length) {
    //     Object.assign(params, extra);
    // }

    const query = qs.stringify(params, { encode: false });
    return `${url}?${query}`;
}
