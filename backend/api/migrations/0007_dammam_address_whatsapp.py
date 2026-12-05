from django.db import migrations, models

NEW_ADDRESS = 'Dammam\nEastern Province\nKSA'
NEW_MAP = 'https://www.google.com/maps/search/?api=1&query=Dammam%2C+Eastern+Province%2C+Saudi+Arabia'
WHATSAPP = '+966 56 595 7433'
OLD_MAP = 'https://maps.app.goo.gl/RAB2YFVWJQF3d8QG6'


def move_to_dammam(apps, schema_editor):
    """The head office moved to Dammam, and WhatsApp chat uses the new number: update the saved contact details (client request)."""
    SiteSettings = apps.get_model('api', 'SiteSettings')
    for s in SiteSettings.objects.all():
        changed = []
        if 'Jeddah' in s.address:
            s.address = NEW_ADDRESS
            changed.append('address')
        if s.map_url == OLD_MAP:
            s.map_url = NEW_MAP
            changed.append('map_url')
        if not s.whatsapp.strip():
            s.whatsapp = WHATSAPP
            changed.append('whatsapp')
        if changed:
            s.save(update_fields=changed)


class Migration(migrations.Migration):

    dependencies = [
        ('api', '0006_remove_unused_catalogue'),
    ]

    operations = [
        migrations.AlterField(
            model_name='sitesettings',
            name='address',
            field=models.TextField(default=NEW_ADDRESS, help_text='One line per row'),
        ),
        migrations.AlterField(
            model_name='sitesettings',
            name='map_url',
            field=models.URLField(blank=True, default=NEW_MAP),
        ),
        migrations.AlterField(
            model_name='sitesettings',
            name='whatsapp',
            field=models.CharField(blank=True, default=WHATSAPP, help_text='Number with country code, e.g. +966 55 123 4567', max_length=40),
        ),
        migrations.RunPython(move_to_dammam, migrations.RunPython.noop),
    ]
