import { Request, Response, NextFunction } from 'express';
import { prisma } from '../prisma/client';
import { shopSettingsSchema } from '../validators';
import { AuthenticatedRequest } from '../types';

export class SettingsController {
  /**
   * Public: Get barbershop settings
   */
  public static async getSettings(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      let settings = await prisma.shopSettings.findFirst();

      if (!settings) {
        // Initialize default settings if none exists
        settings = await prisma.shopSettings.create({
          data: {
            id: 'default',
            shopName: 'Craft Barbershop',
            logo: '/images/craft/craft-logo.jpg',
            address: "Toshkent shahar, Shayxontohur tumani, Bunyodkor shoh ko'chasi, 8G",
            phone: '+998 77 205 99 99',
            yandexMapsUrl: 'https://yandex.uz/maps/org/craft/155360212237/',
            googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Craft+Barbershop+Bunyodkor+8G+Tashkent',
            openingHours: 'Har kuni: 09:00 - 22:00',
            instagramUrl: 'https://www.instagram.com/craft_barbershop/',
            telegramUrl: '',
            description: "Sizning imidjingiz — bizning san'atimiz. Bunyodkor shoh ko'chasi 8G manzilida joylashgan zamonaviy erkaklar barbershopi.",
          },
        });
      }

      res.json({ success: true, settings });
    } catch (error) {
      next(error);
    }
  }

  /**
   * ADMIN: Update barbershop settings
   */
  public static async adminUpdateSettings(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = shopSettingsSchema.partial().parse(req.body);

      let settings = await prisma.shopSettings.findFirst();
      if (settings) {
        settings = await prisma.shopSettings.update({
          where: { id: settings.id },
          data: {
            shopName: data.shopName || settings.shopName,
            logo: (data.logo !== undefined && data.logo !== null) ? data.logo : settings.logo,
            address: (data.address !== undefined && data.address !== null) ? data.address : settings.address,
            phone: (data.phone !== undefined && data.phone !== null) ? data.phone : settings.phone,
            yandexMapsUrl: (data.yandexMapsUrl !== undefined && data.yandexMapsUrl !== null) ? data.yandexMapsUrl : settings.yandexMapsUrl,
            googleMapsUrl: data.googleMapsUrl,
            openingHours: (data.openingHours !== undefined && data.openingHours !== null) ? data.openingHours : settings.openingHours,
            instagramUrl: data.instagramUrl,
            telegramUrl: data.telegramUrl,
            description: data.description,
            eskizEmail: data.eskizEmail !== undefined ? data.eskizEmail : settings.eskizEmail,
            eskizPassword: data.eskizPassword !== undefined ? data.eskizPassword : settings.eskizPassword,
            smsEnabled: data.smsEnabled !== undefined ? data.smsEnabled : settings.smsEnabled,
          },
        });
      } else {
        settings = await prisma.shopSettings.create({
          data: {
            shopName: data.shopName || 'Craft Barbershop',
            logo: data.logo || '/images/craft/craft-logo.jpg',
            address: data.address || "Toshkent shahar, Shayxontohur tumani, Bunyodkor shoh ko'chasi, 8G",
            phone: data.phone || '+998 77 205 99 99',
            yandexMapsUrl: data.yandexMapsUrl || 'https://yandex.uz/maps/org/craft/155360212237/',
            googleMapsUrl: data.googleMapsUrl || 'https://www.google.com/maps/search/?api=1&query=Craft+Barbershop+Bunyodkor+8G+Tashkent',
            openingHours: data.openingHours || 'Har kuni: 09:00 - 22:00',
            instagramUrl: data.instagramUrl,
            telegramUrl: data.telegramUrl,
            description: data.description,
            eskizEmail: data.eskizEmail || null,
            eskizPassword: data.eskizPassword || null,
            smsEnabled: data.smsEnabled !== undefined ? data.smsEnabled : true,
          },
        });
      }

      res.json({
        success: true,
        message: 'Barbershop sozlamalari yangilandi',
        settings,
      });
    } catch (error) {
      next(error);
    }
  }
}
