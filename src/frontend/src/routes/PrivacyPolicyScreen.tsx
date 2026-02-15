import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Shield } from 'lucide-react';

export default function PrivacyPolicyScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Button
          onClick={() => navigate({ to: '/profile' })}
          variant="outline"
          size="lg"
          className="mb-6 rounded-2xl font-bold shadow-kid"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Voltar
        </Button>

        <Card className="shadow-kid-lg border-4 rounded-3xl overflow-hidden">
          <CardHeader className="bg-primary text-primary-foreground text-center py-8">
            <Shield className="w-16 h-16 mx-auto mb-4" />
            <CardTitle className="text-4xl font-black">
              Privacy Policy
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 space-y-6 text-foreground">
            <section>
              <h2 className="text-2xl font-black mb-3">Our Commitment to Kids' Safety</h2>
              <p className="text-lg leading-relaxed">
                KidsPlay Desenhos is designed specifically for children aged 3-10 years. We are committed to providing a safe, secure, and fun environment for kids to enjoy cartoons.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-black mb-3">Information We Collect</h2>
              <p className="text-lg leading-relaxed mb-2">
                We collect minimal information necessary to provide our service:
              </p>
              <ul className="list-disc list-inside space-y-2 text-lg ml-4">
                <li>Display name (chosen by parent/guardian)</li>
                <li>Account authentication data (via Internet Identity)</li>
                <li>Favorite cartoons list</li>
                <li>Premium subscription status</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-black mb-3">What We Don't Collect</h2>
              <p className="text-lg leading-relaxed mb-2">
                We do NOT collect:
              </p>
              <ul className="list-disc list-inside space-y-2 text-lg ml-4">
                <li>Personal contact information (email, phone, address)</li>
                <li>Location data</li>
                <li>Photos or videos from your device</li>
                <li>Any sensitive personal information</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-black mb-3">Safety Features</h2>
              <ul className="list-disc list-inside space-y-2 text-lg ml-4">
                <li>No comments or chat features</li>
                <li>No social sharing capabilities</li>
                <li>No third-party advertising tracking</li>
                <li>Content curated for children</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-black mb-3">Data Storage</h2>
              <p className="text-lg leading-relaxed">
                All data is securely stored on the Internet Computer blockchain. We use industry-standard security practices to protect your information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-black mb-3">Parental Rights</h2>
              <p className="text-lg leading-relaxed">
                Parents and guardians have the right to review, modify, or delete their child's account data at any time through the profile settings.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-black mb-3">Contact</h2>
              <p className="text-lg leading-relaxed">
                If you have questions about our privacy practices, please contact us through the app settings.
              </p>
            </section>

            <div className="pt-6 border-t-4 border-border">
              <p className="text-sm text-muted-foreground text-center">
                Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
