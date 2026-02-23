import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Plus, Trash2, UserPlus, Shield, BadgeCheck, X, Mail, Phone, Briefcase, User, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface TeamManagementModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface TeamMember {
  id: string;
  name: string;
  nationalId: string;
  position: string;
  email: string;
  phone: string;
  oshRole: string;
  accredited: boolean;
}

const oshRoles = [
  { value: 'safety-officer', labelEn: 'Safety Officer', labelAr: 'مسؤول السلامة' },
  { value: 'hse-supervisor', labelEn: 'HSE Supervisor', labelAr: 'مشرف الصحة والسلامة والبيئة' },
  { value: 'safety-engineer', labelEn: 'Safety Engineer', labelAr: 'مهندس السلامة' },
  { value: 'training-specialist', labelEn: 'Training Specialist', labelAr: 'أخصائي تدريب' },
  { value: 'risk-assessor', labelEn: 'Risk Assessment Specialist', labelAr: 'أخصائي تقييم المخاطر' },
  { value: 'fire-safety', labelEn: 'Fire Safety Specialist', labelAr: 'أخصائي السلامة من الحريق' },
];

export function TeamManagementModal({ open, onOpenChange }: TeamManagementModalProps) {
  const { language } = useLanguage();
  const { toast } = useToast();
  const isRTL = language === 'ar';
  const [showAddForm, setShowAddForm] = useState(false);

  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    {
      id: '1',
      name: 'Ahmed Al-Qahtani',
      nationalId: '1234567890',
      position: 'HSE Manager',
      email: 'ahmed@alsalama.sa',
      phone: '+966555111222',
      oshRole: 'hse-supervisor',
      accredited: true,
    },
    {
      id: '2',
      name: 'Mohammed Al-Harbi',
      nationalId: '1234567891',
      position: 'Safety Engineer',
      email: 'mohammed@alsalama.sa',
      phone: '+966555111223',
      oshRole: 'safety-engineer',
      accredited: true,
    },
    {
      id: '3',
      name: 'Khalid Al-Dosari',
      nationalId: '1234567892',
      position: 'Training Coordinator',
      email: 'khalid@alsalama.sa',
      phone: '+966555111224',
      oshRole: 'training-specialist',
      accredited: false,
    },
  ]);

  const [newMember, setNewMember] = useState<Partial<TeamMember>>({
    name: '',
    nationalId: '',
    position: '',
    email: '',
    phone: '',
    oshRole: '',
  });

  const getRoleLabel = (roleValue: string) => {
    const role = oshRoles.find(r => r.value === roleValue);
    return role ? (isRTL ? role.labelAr : role.labelEn) : roleValue;
  };

  const handleAddMember = () => {
    if (!newMember.name || !newMember.nationalId || !newMember.oshRole) {
      toast({
        title: isRTL ? 'خطأ' : 'Error',
        description: isRTL ? 'يرجى ملء جميع الحقول المطلوبة' : 'Please fill all required fields',
        variant: 'destructive',
      });
      return;
    }

    const member: TeamMember = {
      id: Date.now().toString(),
      name: newMember.name!,
      nationalId: newMember.nationalId!,
      position: newMember.position || '',
      email: newMember.email || '',
      phone: newMember.phone || '',
      oshRole: newMember.oshRole!,
      accredited: false,
    };

    setTeamMembers(prev => [...prev, member]);
    setNewMember({
      name: '',
      nationalId: '',
      position: '',
      email: '',
      phone: '',
      oshRole: '',
    });
    setShowAddForm(false);

    toast({
      title: isRTL ? 'تمت الإضافة' : 'Member Added',
      description: isRTL ? 'تم إضافة عضو الفريق بنجاح' : 'Team member has been added successfully',
    });
  };

  const handleRemoveMember = (memberId: string) => {
    setTeamMembers(prev => prev.filter(m => m.id !== memberId));
    toast({
      title: isRTL ? 'تم الحذف' : 'Member Removed',
      description: isRTL ? 'تم حذف عضو الفريق' : 'Team member has been removed',
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[650px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className={cn("flex items-center gap-2", isRTL && "flex-row-reverse")}>
            <Users className="w-5 h-5 text-primary" />
            {isRTL ? 'إدارة الفريق / موظفي السلامة' : 'Manage Team / OSH Personnel'}
          </DialogTitle>
        </DialogHeader>

        {/* Team Stats */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="p-3 rounded-lg bg-primary/10 text-center">
            <p className="text-2xl font-bold text-primary">{teamMembers.length}</p>
            <p className="text-xs text-muted-foreground">
              {isRTL ? 'إجمالي الأعضاء' : 'Total Members'}
            </p>
          </div>
          <div className="p-3 rounded-lg bg-tertiary/10 text-center">
            <p className="text-2xl font-bold text-tertiary">
              {teamMembers.filter(m => m.accredited).length}
            </p>
            <p className="text-xs text-muted-foreground">
              {isRTL ? 'معتمدين' : 'Accredited'}
            </p>
          </div>
          <div className="p-3 rounded-lg bg-secondary/10 text-center">
            <p className="text-2xl font-bold text-secondary">
              {teamMembers.filter(m => !m.accredited).length}
            </p>
            <p className="text-xs text-muted-foreground">
              {isRTL ? 'قيد الاعتماد' : 'Pending'}
            </p>
          </div>
        </div>

        {/* Team Members List */}
        <div className="mt-4 space-y-3">
          <div className={cn("flex items-center justify-between", isRTL && "flex-row-reverse")}>
            <h4 className="font-medium">
              {isRTL ? 'أعضاء الفريق' : 'Team Members'}
            </h4>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAddForm(!showAddForm)}
              className="gap-1"
            >
              {showAddForm ? (
                <>
                  <X className="w-4 h-4" />
                  {isRTL ? 'إلغاء' : 'Cancel'}
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  {isRTL ? 'إضافة عضو' : 'Add Member'}
                </>
              )}
            </Button>
          </div>

          {/* Add Member Form */}
          <AnimatePresence>
            {showAddForm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="p-4 rounded-xl bg-muted/30 border border-border space-y-4 overflow-hidden"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className={cn("text-sm font-medium flex items-center gap-2", isRTL && "flex-row-reverse")}>
                      <User className="w-4 h-4 text-muted-foreground" />
                      {isRTL ? 'الاسم الكامل' : 'Full Name'}
                      <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      value={newMember.name}
                      onChange={(e) => setNewMember(prev => ({ ...prev, name: e.target.value }))}
                      placeholder={isRTL ? "أحمد الخالدي" : "Ahmed Al-Khalidi"}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className={cn("text-sm font-medium flex items-center gap-2", isRTL && "flex-row-reverse")}>
                      <CreditCard className="w-4 h-4 text-muted-foreground" />
                      {isRTL ? 'رقم الهوية' : 'National ID'}
                      <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      value={newMember.nationalId}
                      onChange={(e) => setNewMember(prev => ({ ...prev, nationalId: e.target.value }))}
                      placeholder="1234567890"
                      dir="ltr"
                      maxLength={10}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className={cn("text-sm font-medium flex items-center gap-2", isRTL && "flex-row-reverse")}>
                      <Briefcase className="w-4 h-4 text-muted-foreground" />
                      {isRTL ? 'المسمى الوظيفي' : 'Position'}
                    </Label>
                    <Input
                      value={newMember.position}
                      onChange={(e) => setNewMember(prev => ({ ...prev, position: e.target.value }))}
                      placeholder={isRTL ? "مهندس السلامة" : "Safety Engineer"}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className={cn("text-sm font-medium flex items-center gap-2", isRTL && "flex-row-reverse")}>
                      <Shield className="w-4 h-4 text-muted-foreground" />
                      {isRTL ? 'دور السلامة' : 'OSH Role'}
                      <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={newMember.oshRole}
                      onValueChange={(value) => setNewMember(prev => ({ ...prev, oshRole: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={isRTL ? "اختر الدور" : "Select Role"} />
                      </SelectTrigger>
                      <SelectContent>
                        {oshRoles.map(role => (
                          <SelectItem key={role.value} value={role.value}>
                            {isRTL ? role.labelAr : role.labelEn}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className={cn("text-sm font-medium flex items-center gap-2", isRTL && "flex-row-reverse")}>
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      {isRTL ? 'البريد الإلكتروني' : 'Email'}
                    </Label>
                    <Input
                      type="email"
                      value={newMember.email}
                      onChange={(e) => setNewMember(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="email@company.sa"
                      dir="ltr"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className={cn("text-sm font-medium flex items-center gap-2", isRTL && "flex-row-reverse")}>
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      {isRTL ? 'رقم الهاتف' : 'Phone'}
                    </Label>
                    <Input
                      type="tel"
                      value={newMember.phone}
                      onChange={(e) => setNewMember(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="+966555000111"
                      dir="ltr"
                      maxLength={15}
                    />
                  </div>
                </div>

                <Button onClick={handleAddMember} className="w-full gap-2">
                  <Plus className="w-4 h-4" />
                  {isRTL ? 'إضافة العضو' : 'Add Member'}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Members List */}
          <div className="space-y-2 max-h-[280px] overflow-y-auto">
            {teamMembers.map((member) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "p-3 rounded-lg border transition-colors",
                  member.accredited 
                    ? "bg-tertiary/5 border-tertiary/30" 
                    : "bg-muted/30 border-border"
                )}
              >
                <div className={cn("flex items-start justify-between", isRTL && "flex-row-reverse")}>
                  <div className={cn("flex items-start gap-3", isRTL && "flex-row-reverse")}>
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center",
                      member.accredited ? "bg-tertiary/20" : "bg-muted"
                    )}>
                      {member.accredited ? (
                        <BadgeCheck className="w-5 h-5 text-tertiary" />
                      ) : (
                        <Shield className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{member.name}</p>
                      <p className="text-xs text-muted-foreground">{member.position}</p>
                      <div className={cn("flex items-center gap-2 mt-1", isRTL && "flex-row-reverse")}>
                        <span className={cn(
                          "text-xs px-2 py-0.5 rounded-full",
                          member.accredited 
                            ? "bg-tertiary/20 text-tertiary" 
                            : "bg-secondary/20 text-secondary"
                        )}>
                          {getRoleLabel(member.oshRole)}
                        </span>
                        {member.accredited && (
                          <span className="text-xs text-tertiary flex items-center gap-1">
                            <BadgeCheck className="w-3 h-3" />
                            {isRTL ? 'معتمد' : 'Accredited'}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                    onClick={() => handleRemoveMember(member.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                <div className={cn("flex items-center gap-4 mt-2 text-xs text-muted-foreground", isRTL && "flex-row-reverse")}>
                  {member.email && (
                    <span className={cn("flex items-center gap-1", isRTL && "flex-row-reverse")}>
                      <Mail className="w-3 h-3" />
                      {member.email}
                    </span>
                  )}
                  {member.phone && (
                    <span className={cn("flex items-center gap-1", isRTL && "flex-row-reverse")}>
                      <Phone className="w-3 h-3" />
                      {member.phone}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-border">
          <Button onClick={() => onOpenChange(false)} className="w-full">
            {isRTL ? 'إغلاق' : 'Close'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
