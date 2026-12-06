from django.db import migrations, models

JEDDAH = 'Othman Bin Afan Street\nPO Box No. 16301\nJeddah 22234, Saudi Arabia'
JEDDAH_MAP = 'https://maps.app.goo.gl/RAB2YFVWJQF3d8QG6'
DAMMAM = 'Dammam\nEastern Province\nKSA'
DAMMAM_MAP = 'https://www.google.com/maps/search/?api=1&query=Dammam%2C+Eastern+Province%2C+Saudi+Arabia'


def jeddah_first(apps, schema_editor):
    """Jeddah stays the first address and Dammam becomes the second (client request)."""
    SiteSettings = apps.get_model('api', 'SiteSettings')
    for s in SiteSettings.objects.all():
        changed = []
        if s.address.strip() == DAMMAM:
            s.address = JEDDAH
            changed.append('address')
        if s.map_url == DAMMAM_MAP:
            s.map_url = JEDDAH_MAP
            changed.append('map_url')
        if changed:
            s.save(update_fields=changed)


class Migration(migrations.Migration):

    dependencies = [
        ('api', '0007_dammam_address_whatsapp'),
    ]

    operations = [
        migrations.AlterField(
            model_name='sitesettings',
            name='address',
            field=models.TextField(default=JEDDAH, help_text='One line per row'),
        ),
        migrations.AlterField(
            model_name='sitesettings',
            name='map_url',
            field=models.URLField(blank=True, default=JEDDAH_MAP),
        ),
        migrations.AddField(
            model_name='sitesettings',
            name='address_2',
            field=models.TextField(blank=True, default=DAMMAM, help_text='Second office, one line per row (leave empty to hide)'),
        ),
        migrations.AddField(
            model_name='sitesettings',
            name='map_url_2',
            field=models.URLField(blank=True, default=DAMMAM_MAP),
        ),
        migrations.RunPython(jeddah_first, migrations.RunPython.noop),
    ]
