from rest_framework import viewsets, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import QuoteRequest, ContactInquiry, SiteSettings
from .notify import notify_new
from .serializers import (
    QuoteRequestSerializer,
    ContactInquirySerializer
)

@api_view(['GET'])
def health_check(request):
    return Response({
        "status": "healthy",
        "system": "Masar Arabia Industrial Portal API",
        "version": "2.0.0",
        "market": "Saudi Arabia & GCC Industrial Infrastructure"
    }, status=status.HTTP_200_OK)


class QuoteRequestViewSet(viewsets.ModelViewSet):
    queryset = QuoteRequest.objects.all().order_by('-created_at')
    serializer_class = QuoteRequestSerializer
    # Public endpoints accept new submissions only; the team reads them in the admin panel.
    # (Allowing GET here would let anyone list every customer's name, email and phone.)
    http_method_names = ['post', 'options']
    # No login on public forms: with session auth, a browser that is also logged into the admin panel
    # sends its session cookie, which turns on Django's CSRF check and rejects the form with 403.
    authentication_classes = []

    def perform_create(self, serializer):
        q = serializer.save()
        notify_new(
            f'New quote request {q.rfq_number} — {q.company_name}',
            [
                f'RFQ: {q.rfq_number}', f'Name: {q.full_name}', f'Company: {q.company_name}',
                f'Email: {q.email}', f'Phone: {q.phone}', f'Location: {q.project_location}',
                f'Product: {q.product_category}', f'Quantity: {q.estimated_quantity}', '', q.specifications_notes,
            ],
            reply_to=q.email,
        )


class ContactInquiryViewSet(viewsets.ModelViewSet):
    queryset = ContactInquiry.objects.all().order_by('-created_at')
    serializer_class = ContactInquirySerializer
    # Public endpoints accept new submissions only; the team reads them in the admin panel.
    # (Allowing GET here would let anyone list every customer's name, email and phone.)
    http_method_names = ['post', 'options']
    # No login on public forms: with session auth, a browser that is also logged into the admin panel
    # sends its session cookie, which turns on Django's CSRF check and rejects the form with 403.
    authentication_classes = []

    def perform_create(self, serializer):
        m = serializer.save()
        notify_new(
            f'New website message — {m.subject}',
            [f'Name: {m.name}', f'Email: {m.email}', f'Phone: {m.phone}', f'Subject: {m.subject}', '', m.message],
            reply_to=m.email,
        )


@api_view(['GET'])
def public_site_settings(request):
    """Contact details for the website (public — never includes the notification emails)."""
    s = SiteSettings.load()
    return Response({
        'company': s.company,
        'phone_display': s.phone_display,
        'email': s.email,
        'address_lines': [line.strip() for line in s.address.splitlines() if line.strip()],
        'map_url': s.map_url,
        'address_2_lines': [line.strip() for line in s.address_2.splitlines() if line.strip()],
        'map_url_2': s.map_url_2,
        'whatsapp': s.whatsapp,
        'working_hours': s.working_hours,
        'facebook': s.facebook,
        'instagram': s.instagram,
        'linkedin': s.linkedin,
        'contact_intro': s.contact_intro,
    })
