import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, Eye, FileText, Loader2, Plus, Printer, Send } from 'lucide-react';
import type { Application } from '../types';

export function AdmissionLetterCard({
  application,
  actionLoading,
  onGenerate,
  onDownload,
  onPreview,
  onPrint,
  onSend,
}: {
  application: Application;
  actionLoading: boolean;
  onGenerate: () => void;
  onDownload: () => void;
  onPreview: () => void;
  onPrint: () => void;
  onSend: () => void;
}) {
  return (
    <Card className="border-l-4 border-l-green-500 shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-green-700">
          <div className="p-2 bg-green-100 rounded-lg">
            <FileText className="h-5 w-5 text-green-600" />
          </div>
          Admission Letter
        </CardTitle>
      </CardHeader>
      <CardContent>
        {application.admissionLetterUrl ? (
          <div className="flex flex-wrap items-center gap-2">
            <Button onClick={onDownload} className="bg-green-600 hover:bg-green-700 text-white shadow-sm hover:shadow transition-all">
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
            <Button onClick={onPreview} variant="outline" className="border-green-300 text-green-700 hover:bg-green-50 transition-all">
              <Eye className="mr-2 h-4 w-4" />
              Preview
            </Button>
            <Button onClick={onPrint} variant="outline" className="border-green-300 text-green-700 hover:bg-green-50 transition-all">
              <Printer className="mr-2 h-4 w-4" />
              Print
            </Button>
            <Button onClick={onSend} variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-50 transition-all">
              <Send className="mr-2 h-4 w-4" />
              Send
            </Button>
            <Button onClick={onGenerate} variant="ghost" disabled={actionLoading} className="text-gray-500 hover:bg-gray-100 transition-all">
              {actionLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Plus className="mr-2 h-4 w-4" />
              )}
              Regenerate
            </Button>
          </div>
        ) : (
          <Button onClick={onGenerate} disabled={actionLoading} className="bg-green-600 hover:bg-green-700 text-white shadow-sm hover:shadow transition-all">
            {actionLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <FileText className="mr-2 h-4 w-4" />
                Generate Admission Letter
              </>
            )}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
