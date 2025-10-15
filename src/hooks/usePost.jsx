import { useMutation } from '@tanstack/react-query'
import { api, queryBuilder, helper } from '../services'

export async function postData(props) {
  try {
    const {
      url,
      data,
      params,
      method = 'post',
      config = {},
      requiresToken = false, // ✅ token opsiyasi
    } = props || {}

    const m = String(method).toLowerCase()
    if (typeof api[m] !== 'function') {
      throw new Error(`Unsupported method: ${method}`)
    }

    const fullUrl = queryBuilder(url, {
      ...(params || {}),
      extra: { ...(params?.extra || {}) },
    })

    // ✅ Token qo‘shish
    if (requiresToken) {
      const token = localStorage.getItem('token')
      if (token) {
        config.headers = {
          ...config.headers,
          Authorization: `Bearer ${token}`,
        }
      }
    }

    const res = await api[m](
      fullUrl,
      data instanceof FormData ? data : helper.removeEmptyFields(data),
      config
    )

    return res.data
  } catch (error) {
    console.error('postData error:', error)
    throw error
  }
}

// ✅ Default export — shart!
const usePost = () => useMutation({ mutationFn: postData })
export default usePost






// import { useMutation } from '@tanstack/react-query'
// import { api, queryBuilder,helper } from '../services'

// export async function postData(props) {
//  try {
//   const {
//    url,            // <- make sure it's 'url', not 'ulr'
//    data,
//    params,
//    method = 'post',// <- lower-case to match axios: post/put/patch/delete
//    config,         // <- keep name consistent (not 'configs')
//   } = props || {}
  
//   const m = String(method).toLowerCase()
//   if (typeof api[m] !== 'function') {
//    throw new Error(`Unsupported method: ${method}`)
//   }

//   const fullUrl = queryBuilder(url, {
//    ...(params || {}),
//    extra: { ...(params?.extra || {}) },
//   })

//   // axios signature: api.patch(url, data, config)
//   const res = await api[m](fullUrl,  data instanceof FormData ? data : helper.removeEmptyFields(data), config)
//   return res.data // return just data for convenience
//  } catch (error) {
    
//   console.error('postData error:', error)
//   throw error
//  }
// }

// const usePost = () => useMutation({ mutationFn: postData })
// export default usePost
