import { OAuth2Client } from 'google-auth-library'
import { prisma } from '../../infra/db/prisma'

const oauth2Client = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_CALLBACK_URL
)

export const authService = {
  getGoogleAuthUrl(): string {
    return oauth2Client.generateAuthUrl({
      access_type: 'offline',
      scope: ['email', 'profile'],
      prompt: 'select_account',
    })
  },

  async handleGoogleCallback(code: string) {
    const { tokens } = await oauth2Client.getToken(code)
    oauth2Client.setCredentials(tokens)

    const userInfoRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: { Authorization: `Bearer ${tokens.access_token}` },
    })

    const googleUser = await userInfoRes.json() as {
      id: string
      email: string
      name: string
    }

    const user = await prisma.user.upsert({
      where: { email: googleUser.email },
      update: {
        googleId: googleUser.id,
        nome: googleUser.name,
      },
      create: {
        email:    googleUser.email,
        googleId: googleUser.id,
        nome:     googleUser.name,
        role:     'USER',
        status:   'ACTIVE',   // novos usuarios ja entram como ACTIVE
      },
    })

    return user
  },

  async getUserById(id: string) {
    return prisma.user.findUnique({ where: { id } })
  },
}
