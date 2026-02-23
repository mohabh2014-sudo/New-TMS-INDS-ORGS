import { FolderOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useLanguage } from '@/contexts/LanguageContext';
import { DocumentOwnerType } from '@/lib/documentClassification';
import { AccountDocumentsTab } from './AccountDocumentsTab';
import { ApplicationDocumentsTab } from './ApplicationDocumentsTab';

interface MyDocumentsSectionProps {
  userId: string;
  ownerType: DocumentOwnerType;
}

export function MyDocumentsSection({ userId, ownerType }: MyDocumentsSectionProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const applicantType = ownerType === 'IND' ? 'individual' : 'organization';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.3 }}
      className="glass-card p-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <FolderOpen className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold">
            {isRTL ? 'مستنداتي' : 'My Documents'}
          </h2>
          <p className="text-sm text-muted-foreground">
            {isRTL
              ? 'إدارة مستندات حسابك والاطلاع على مستندات الطلبات'
              : 'Manage your account documents and view application documents'}
          </p>
        </div>
      </div>

      <Tabs defaultValue="account" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="account">
            {isRTL ? 'مستندات الحساب' : 'Account Documents'}
          </TabsTrigger>
          <TabsTrigger value="applications">
            {isRTL ? 'سجل الطلبات' : 'Application History'}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="account" className="mt-0">
          <AccountDocumentsTab userId={userId} ownerType={ownerType} />
        </TabsContent>

        <TabsContent value="applications" className="mt-0">
          <ApplicationDocumentsTab userId={userId} applicantType={applicantType} />
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
