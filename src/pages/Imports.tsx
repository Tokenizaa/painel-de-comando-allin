import * as React from 'react';
import { 
  Upload, 
  FileSpreadsheet, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  Search,
  Check,
  X,
  FileCheck,
  RotateCcw,
  Loader2,
  Users,
  ShoppingBag
} from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table';
import { Badge } from '@/src/components/ui/badge';
import { toast } from 'sonner';
import { cn } from '@/src/lib/utils';
import * as XLSX from 'xlsx';

type ImportStep = 'upload' | 'mapping' | 'validation' | 'processing' | 'success';

interface ColumnMapping {
  original: string;
  mapped: string;
  confidence: number;
}

const FIELD_OPTIONS = [
  { value: 'name', label: 'Nome Completo', keywords: ['nome', 'name', 'comprador', 'contato'] },
  { value: 'email', label: 'E-mail', keywords: ['email', 'e-mail', 'mail'] },
  { value: 'phone', label: 'Telefone/WhatsApp', keywords: ['telefone', 'phone', 'celular', 'whatsapp', 'fones'] },
  { value: 'cpf', label: 'CPF/CNPJ', keywords: ['cpf', 'cnpj', 'documento'] },
  { value: 'city', label: 'Cidade', keywords: ['cidade', 'city', 'municipio'] },
  { value: 'state', label: 'Estado/UF', keywords: ['estado', 'uf', 'state'] },
  { value: 'value', label: 'Valor', keywords: ['valor', 'amount', 'preco', 'subtotal'] },
  { value: 'date', label: 'Data', keywords: ['data', 'date', 'criado em'] },
];

export const Imports = () => {
  const [step, setStep] = React.useState<ImportStep>('upload');
  const [file, setFile] = React.useState<File | null>(null);
  const [data, setData] = React.useState<any[]>([]);
  const [headers, setHeaders] = React.useState<string[]>([]);
  const [mappings, setMappings] = React.useState<ColumnMapping[]>([]);

  const onDrop = React.useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setFile(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      const bstr = e.target?.result;
      const wb = XLSX.read(bstr, { type: 'binary' });
      const wsname = wb.SheetNames[0];
      const ws = wb.Sheets[wsname];
      const json = XLSX.utils.sheet_to_json(ws, { header: 1 }) as any[][];
      
      if (json.length > 0) {
        const headers = (json[0] as string[]).filter(h => h);
        setHeaders(headers);
        setData(json.slice(1));
        
        // Auto-mapping logic
        const initialMappings = headers.map(header => {
          const lowerHeader = header.toLowerCase();
          const found = FIELD_OPTIONS.find(opt => 
            opt.keywords.some(k => lowerHeader.includes(k))
          );
          return {
            original: header,
            mapped: found ? found.value : 'ignore',
            confidence: found ? 0.9 : 0
          };
        });
        setMappings(initialMappings);
        setStep('mapping');
        toast.success('Arquivo carregado com sucesso!');
      }
    };
    reader.readAsBinaryString(file);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls']
    },
    multiple: false
  } as any);

  const handleProcess = () => {
    setStep('processing');
    setTimeout(() => {
      setStep('success');
      toast.success('Processamento concluído!');
    }, 2500);
  };

  const renderUpload = () => (
    <div className="max-w-3xl mx-auto space-y-8 py-12">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Importar Dados</h2>
        <p className="text-gray-500">Suba arquivos de Afiliados, Pedidos ou Produtos para processamento automático.</p>
      </div>

      <div 
        {...getRootProps()} 
        className={cn(
          "relative border-2 border-dashed rounded-xl p-12 transition-all cursor-pointer flex flex-col items-center justify-center gap-4 bg-gray-50/50 dark:bg-zinc-900/50",
          isDragActive ? "border-blue-500 bg-blue-50/50 dark:bg-blue-900/10" : "border-gray-200 dark:border-zinc-800 hover:border-gray-300 dark:hover:border-zinc-700"
        )}
      >
        <input {...getInputProps()} />
        <div className="w-16 h-16 rounded-full bg-white dark:bg-zinc-800 shadow-sm flex items-center justify-center">
          <Upload className={cn("w-8 h-8", isDragActive ? "text-blue-500" : "text-gray-400")} />
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold">Arraste ou clique para selecionar</p>
          <p className="text-sm text-gray-500 mt-1">Formatos suportados: CSV, XLSX (Max 50MB)</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: Users, title: 'Afiliados', desc: 'Dados cadastrais e indicadores' },
          { icon: ShoppingBag, title: 'Pedidos', desc: 'Vendas, pagamentos e status' },
          { icon: FileSpreadsheet, title: 'Produtos', desc: 'SKUs, categorias e preços' },
        ].map((type, i) => (
          <Card key={i} className="hover:border-gray-300 dark:hover:border-zinc-700 transition-colors cursor-default">
            <CardContent className="p-4 flex flex-col items-center text-center">
              <type.icon size={24} className="text-gray-400 mb-2" />
              <p className="text-sm font-semibold">{type.title}</p>
              <p className="text-xs text-gray-400">{type.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderMapping = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Mapeamento de Colunas</h2>
          <p className="text-gray-500">Verifique se as colunas da sua planilha correspondem aos campos do sistema.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setStep('upload')}>Voltar</Button>
          <Button onClick={() => setStep('validation')}>Confirmar Mapeamento <ArrowRight className="ml-2 h-4 w-4" /></Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader className="pb-3 px-4 pt-4">
              <CardTitle className="text-base">Mapeamento Inteligente</CardTitle>
              <CardDescription>Detectamos automaticamente {mappings.filter(m => m.mapped !== 'ignore').length} campos.</CardDescription>
            </CardHeader>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Coluna na Planilha</TableHead>
                  <TableHead>Campo no Sistema</TableHead>
                  <TableHead className="w-24">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mappings.map((mapping, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="font-medium text-blue-600 dark:text-blue-400">{mapping.original}</TableCell>
                    <TableCell>
                      <select 
                        value={mapping.mapped}
                        onChange={(e) => {
                          const newMappings = [...mappings];
                          newMappings[idx].mapped = e.target.value;
                          setMappings(newMappings);
                        }}
                        className="w-full h-9 bg-transparent rounded-md border border-gray-200 dark:border-zinc-800 text-sm px-2 focus:ring-1 outline-none"
                      >
                        <option value="ignore">Ignorar Coluna</option>
                        {FIELD_OPTIONS.map(opt => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    </TableCell>
                    <TableCell>
                      {mapping.mapped !== 'ignore' ? (
                        <Badge variant="default" className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-none">Mapeado</Badge>
                      ) : (
                        <Badge variant="secondary">Ignorado</Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3 px-4 pt-4">
              <CardTitle className="text-base text-gray-500">Preview dos Dados</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-auto max-h-[400px]">
                <Table className="text-[11px]">
                  <TableHeader className="sticky top-0 bg-white dark:bg-zinc-950 z-10">
                    <TableRow>
                      {headers.map((h, i) => <TableHead key={i} className="px-3">{h}</TableHead>)}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.slice(0, 10).map((row, i) => (
                      <TableRow key={i}>
                        {row.map((cell: any, j: number) => <TableCell key={j} className="px-3 border-r last:border-0">{String(cell)}</TableCell>)}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );

  const renderValidation = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Validação & Limpeza</h2>
          <p className="text-gray-500">Normalizando dados para integração operacional.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setStep('mapping')}>Ajustar</Button>
          <Button onClick={handleProcess}>Iniciar Processamento <FileCheck className="ml-2 h-4 w-4" /></Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'Normalização de Telefone', status: 'OK', details: 'Formatado: 55+ DDD Fone' },
          { title: 'Sanitização de CPF/CNPJ', status: 'OK', details: 'Removido pontos e traços' },
          { title: 'Conversão Monetária', status: 'OK', details: 'Transformado em Float' },
          { title: 'Deduplicação de E-mail', status: '28 duplicados', warning: true },
          { title: 'Validação de CEP', status: 'OK', details: '850 endereços válidos' },
          { title: 'Mapeamento de Cidade', status: 'Faltam 5', warning: true },
        ].map((item, i) => (
          <Card key={i} className={cn(item.warning && "border-amber-200 bg-amber-50/20 dark:border-amber-900/50")}>
            <CardContent className="p-4 flex items-start gap-4">
              <div className={cn("p-2 rounded-lg", item.warning ? "bg-amber-100 text-amber-600" : "bg-emerald-100 text-emerald-600")}>
                {item.warning ? <AlertCircle size={20} /> : <CheckCircle2 size={20} />}
              </div>
              <div>
                <p className="text-sm font-semibold">{item.title}</p>
                <p className="text-xs text-gray-500">{item.status} — {item.details}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderProcessing = () => (
    <div className="flex flex-col items-center justify-center py-20 animate-in fade-in zoom-in duration-500">
      <div className="relative mb-8">
        <Loader2 size={64} className="text-blue-500 animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-bold">75%</span>
        </div>
      </div>
      <h2 className="text-2xl font-bold">Processando Importação</h2>
      <p className="text-gray-500 mt-2">Criando Customer Profile e Sincronizando com Analytics...</p>
    </div>
  );

  const renderSuccess = () => (
    <div className="max-w-2xl mx-auto py-12 text-center space-y-6">
      <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
        <Check size={40} />
      </div>
      <h2 className="text-3xl font-bold tracking-tight">Importação finalizada!</h2>
      <p className="text-gray-500">
        Seu arquivo <strong>{file?.name}</strong> foi processado com sucesso.
        Foram criados <strong>1.452</strong> novos registros na base de leads e clientes.
      </p>
      
      <div className="grid grid-cols-2 gap-4 py-6">
        <Card className="bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-900/30">
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-emerald-600">1.452</p>
            <p className="text-xs text-gray-500 font-medium font-sans uppercase">Leads Criados</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold">12h</p>
            <p className="text-xs text-gray-500 font-medium font-sans uppercase">Tempo Estimado</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-3 justify-center">
        <Button variant="outline" onClick={() => setStep('upload')}> <RotateCcw className="mr-2 h-4 w-4" /> Nova Importação</Button>
        <Button>Ir para Leads</Button>
      </div>
    </div>
  );

  return (
    <div className="p-6">
      {step === 'upload' && renderUpload()}
      {step === 'mapping' && renderMapping()}
      {step === 'validation' && renderValidation()}
      {step === 'processing' && renderProcessing()}
      {step === 'success' && renderSuccess()}
    </div>
  );
};
