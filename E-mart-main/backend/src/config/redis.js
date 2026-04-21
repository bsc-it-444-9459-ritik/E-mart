import { Redis } from '@upstash/redis'
import { ENV } from './env.js'

const hasRedisConfig = Boolean(ENV.UPSTASH_REDIS_REST_URL && ENV.UPSTASH_REDIS_REST_TOKEN)
const client = hasRedisConfig
    ? new Redis({
        url: ENV.UPSTASH_REDIS_REST_URL,
        token: ENV.UPSTASH_REDIS_REST_TOKEN
    })
    : null

let redisEnabled = hasRedisConfig
let hasLoggedDisabledMessage = false

const logRedisDisabled = (reason) => {
    if (hasLoggedDisabledMessage) return
    hasLoggedDisabledMessage = true
    console.log(`Redis disabled: ${reason}`)
}

const runRedis = async (operation, fallbackValue) => {
    if (!redisEnabled || !client) {
        return fallbackValue
    }

    try {
        return await operation(client)
    } catch (error) {
        redisEnabled = false
        const message = error?.cause?.code
            ? `${error.message} (${error.cause.code})`
            : error?.message || 'unknown redis error'
        logRedisDisabled(message)
        return fallbackValue
    }
}

if (!hasRedisConfig) {
    logRedisDisabled('missing UPSTASH_REDIS_REST_URL or UPSTASH_REDIS_REST_TOKEN')
}

export const redis = {
    get: async (key) => runRedis((activeClient) => activeClient.get(key), null),
    set: async (key, value, options) => runRedis((activeClient) => activeClient.set(key, value, options), null),
    keys: async (pattern) => runRedis((activeClient) => activeClient.keys(pattern), []),
    del: async (...keys) => {
        if (keys.length === 0) return 0
        return runRedis((activeClient) => activeClient.del(...keys), 0)
    }
}
