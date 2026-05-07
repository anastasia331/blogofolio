import axios from 'axios'
const spaceBaseUrl = 'https://api.spaceflightnewsapi.net/v4'

const httpClient = axios.create({
    baseURL: spaceBaseUrl,
})

export const getSpace = httpClient.get
