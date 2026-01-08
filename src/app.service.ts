import { Injectable } from '@nestjs/common';
import * as crypto from 'crypto';

@Injectable()
export class AppService {
  private readonly privateKey = `-----BEGIN RSA PRIVATE KEY-----
MIICWwIBAAKBgHtlh7ZQApVP78H8AeNnTsm2WTHgBMA2Em9fVjfW1DCZi4Au3MTZ
Q+DZNL9TSYotlgXu+SHBCm/UT0Hb7v8ZxKO6z/xC9v4vJpbgFoUb5TKJ4n9wSpQC
dpxhuQ9tEatijWJRXNwOwdVXb3sIyWZqnHFsFLbhdYl3Jh8w808naaPLAgMBAAEC
gYA/R+UeGNAKVHEnMR6iyRL9nNcHHdQx4kj39pNXlYNB3SxOMzoidS07PQiw6Xx4
MUKTjmcS6VV53g47PxfEmSle+5wu5VMqfC6cMwsc3UvDPy2paXUYIxhBIR6/xG2k
TIUZIVdYZkjKbeP9RCrjejitG32kzGnIIVJyS0Q/BKC26QJBALNHijA+H7bVRgdA
W723K+BsBgPOqKmNFCYyUf4JrQpTpQ8HD3dVABb56kO2rrvZblrx0OCpT+l/W3ow
Pk2/xocCQQCwM+aMbRyZaa4BcrT/7/lHgj7mwYq3bb8YUFcVJ7CiexC+7ER8a+Ad
twJ3upV1Z49Hj83hLsjloY6xsUsNgcWdAkBHQ4G/yYILyF1M1p1hHWW4kNgXPVe4
BhdjU49aHviE6VjsT08rjUM63t7rSbvNehGu3v67vzG/zFtNh83MVBYTAkEApH2/
I6cUxM8YZzerayaewzf++rMBiZ3FgLA3q4Mi7XwPtPyiLrkSPwtDHXys3C5yXq8L
1sUzPNPmf1Hwq8pTLQJAdNuXSs9oaubY+w+Xq/0aEThzN5xzZHoBEvBpwbCHjYuG
kpt6ZeOm/6mRFqsxXE528cXPJc/FkScmUv1BLG7DZw==
-----END RSA PRIVATE KEY-----`;

  private readonly publicKey = `-----BEGIN PUBLIC KEY-----
MIGeMA0GCSqGSIb3DQEBAQUAA4GMADCBiAKBgHtlh7ZQApVP78H8AeNnTsm2WTHg
BMA2Em9fVjfW1DCZi4Au3MTZQ+DZNL9TSYotlgXu+SHBCm/UT0Hb7v8ZxKO6z/xC
9v4vJpbgFoUb5TKJ4n9wSpQCdpxhuQ9tEatijWJRXNwOwdVXb3sIyWZqnHFsFLbh
dYl3Jh8w808naaPLAgMBAAE=
-----END PUBLIC KEY-----`;

  encryptData(payload: string) {
    try {
      const aesKey = crypto.randomBytes(32);
      const iv = crypto.randomBytes(16);

      const cipher = crypto.createCipheriv('aes-256-cbc', aesKey, iv);
      let encryptedPayload = cipher.update(payload, 'utf8', 'base64');
      encryptedPayload += cipher.final('base64');

      const data2 = iv.toString('hex') + ':' + encryptedPayload;

      const encryptedAesKey = crypto.privateEncrypt(this.privateKey, aesKey);
      const data1 = encryptedAesKey.toString('base64');

      return {
        successful: true,
        data: { data1, data2 },
        error_code: null,
      };
    } catch (error) {
      console.error('Encryption error:', error);
      return {
        successful: false,
        error_code: 'ENCRYPTION_FAILED',
        data: null,
      };
    }
  }

  decryptData(data1: string, data2: string) {
    try {
      const encryptedAesKey = Buffer.from(data1, 'base64');
      const aesKey = crypto.publicDecrypt(this.publicKey, encryptedAesKey);

      const parts = data2.split(':');
      const [ivString, encryptedText] = parts;

      if (!ivString || !encryptedText) {
        throw new Error('Invalid format');
      }

      const iv = Buffer.from(ivString, 'hex');

      const decipher = crypto.createDecipheriv('aes-256-cbc', aesKey, iv);
      let decryptedPayload = decipher.update(encryptedText, 'base64', 'utf8');
      decryptedPayload += decipher.final('utf8');

      return {
        successful: true,
        data: { payload: decryptedPayload },
        error_code: null,
      };
    } catch (error) {
      console.error('Decryption error:', error);
      return {
        successful: false,
        error_code: 'DECRYPTION_FAILED',
        data: null,
      };
    }
  }

  getHealth(): { status: string; timestamp: string } {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }
}
