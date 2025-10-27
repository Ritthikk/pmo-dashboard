import { useState } from 'react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { Send, Bot, User, Sparkles, Download } from 'lucide-react';
import { mockEmployees } from '../data/mockData';
import { motion } from 'motion/react';
import { useTheme } from '../context/ThemeContext';
import { cn } from './ui/utils';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  data?: any[];
  timestamp: Date;
}

export function AIChatAssistant() {
  const { theme } = useTheme();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: "Hello! I'm your PMO AI Assistant. I can help you find resources, analyze skills, and answer questions about your team. Try asking me something like 'Show active analysts with Python skills' or 'How many employees are on the bench?'",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI processing
    setTimeout(() => {
      const response = generateResponse(input);
      setMessages(prev => [...prev, response]);
      setIsTyping(false);
    }, 1000);
  };

  const generateResponse = (query: string): Message => {
    const lowerQuery = query.toLowerCase();

    // Query: Show analysts with Python
    if (lowerQuery.includes('analyst') && lowerQuery.includes('python')) {
      const results = mockEmployees.filter(e => 
        e.role === 'Analyst' && 
        e.skillSet.some(s => s.toLowerCase().includes('python')) &&
        e.isActive
      );
      return {
        id: Date.now().toString(),
        type: 'assistant',
        content: `I found ${results.length} active analysts with Python skills:`,
        data: results,
        timestamp: new Date()
      };
    }

    // Query: Bench count
    if (lowerQuery.includes('bench')) {
      const benchCount = mockEmployees.filter(e => e.pod === 'Bench' && e.isActive).length;
      const benchEmployees = mockEmployees.filter(e => e.pod === 'Bench' && e.isActive);
      return {
        id: Date.now().toString(),
        type: 'assistant',
        content: `There are currently ${benchCount} employees on the bench:`,
        data: benchEmployees,
        timestamp: new Date()
      };
    }

    // Query: Employees by skill
    const skills = ['python', 'sql', 'power bi', 'azure', 'aws', 'tableau'];
    const foundSkill = skills.find(skill => lowerQuery.includes(skill));
    if (foundSkill) {
      const results = mockEmployees.filter(e => 
        e.skillSet.some(s => s.toLowerCase().includes(foundSkill)) && e.isActive
      );
      return {
        id: Date.now().toString(),
        type: 'assistant',
        content: `I found ${results.length} active employees with ${foundSkill.toUpperCase()} skills:`,
        data: results,
        timestamp: new Date()
      };
    }

    // Query: Count by role
    if (lowerQuery.includes('how many') && (lowerQuery.includes('manager') || lowerQuery.includes('consultant'))) {
      const role = lowerQuery.includes('manager') ? 'Manager' : 'Consultant';
      const count = mockEmployees.filter(e => e.role === role && e.isActive).length;
      return {
        id: Date.now().toString(),
        type: 'assistant',
        content: `There are ${count} active ${role}s in the system.`,
        timestamp: new Date()
      };
    }

    // Default response
    return {
      id: Date.now().toString(),
      type: 'assistant',
      content: "I can help you with:\n• Finding employees by role, skill, or pod\n• Checking bench status\n• Analyzing resource allocation\n• Viewing upcoming roll-offs\n\nTry asking: 'Show consultants with Azure skills' or 'Who is on the bench?'",
      timestamp: new Date()
    };
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-[#86BC25] to-[#00A3A3] rounded-full flex items-center justify-center">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className={cn(
              "text-2xl",
              theme === 'light' ? 'text-gray-900' : 'text-white'
            )}>AI Chat Assistant</h1>
            <p className={theme === 'light' ? 'text-gray-600' : 'text-gray-400'}>
              Ask me anything about your resources and projects
            </p>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <Card className={cn(
        "flex-1 flex flex-col",
        theme === 'light'
          ? "bg-white border-gray-200"
          : "bg-gradient-to-br from-gray-900 to-gray-900/50 border-gray-800"
      )}>
        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.type === 'assistant' 
                    ? 'bg-gradient-to-br from-[#86BC25] to-[#00A3A3]' 
                    : theme === 'light'
                      ? 'bg-gray-300'
                      : 'bg-gray-700'
                }`}>
                  {message.type === 'assistant' ? (
                    <Bot className="w-5 h-5 text-white" />
                  ) : (
                    <User className="w-5 h-5 text-white" />
                  )}
                </div>
                
                <div className={`flex-1 ${message.type === 'user' ? 'flex justify-end' : ''}`}>
                  <div className={cn(
                    "inline-block max-w-[80%] rounded-lg p-4",
                    message.type === 'assistant' 
                      ? theme === 'light'
                        ? 'bg-gray-100 text-gray-900'
                        : 'bg-gray-800/50 text-white'
                      : theme === 'light'
                        ? 'bg-[#86BC25]/10 text-gray-900 border border-[#86BC25]/30'
                        : 'bg-[#00A3A3]/20 text-white border border-[#00A3A3]/30'
                  )}>
                    <p className="whitespace-pre-line">{message.content}</p>
                    
                    {message.data && message.data.length > 0 && (
                      <>
                        <div className="flex justify-end mt-3 mb-2">
                          <Button
                            onClick={() => {
                              alert('Exporting results to Excel...');
                            }}
                            size="sm"
                            className={cn(
                              "gap-2",
                              theme === 'light'
                                ? "bg-[#86BC25] hover:bg-[#76a820] text-white"
                                : "bg-[#00A3A3] hover:bg-[#008a8a] text-white"
                            )}
                          >
                            <Download className="w-3 h-3" />
                            Export as Excel
                          </Button>
                        </div>
                        <div className="space-y-2">
                          {message.data.map((emp) => (
                            <div 
                              key={emp.id} 
                              className={cn(
                                "p-3 rounded-lg border",
                                theme === 'light'
                                  ? 'bg-white border-gray-200'
                                  : 'bg-gray-900/50 border-gray-700'
                              )}
                            >
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <div className={theme === 'light' ? 'text-gray-900' : 'text-white'}>{emp.name}</div>
                                  <div className={cn(
                                    "text-sm",
                                    theme === 'light' ? 'text-gray-600' : 'text-gray-400'
                                  )}>{emp.email}</div>
                                </div>
                                <Badge className={cn(
                                  theme === 'light'
                                    ? 'bg-purple-100 text-purple-700 border-purple-200'
                                    : 'bg-purple-500/20 text-purple-300 border-purple-500/30'
                                )}>
                                  {emp.role}
                                </Badge>
                              </div>
                              <div className="flex flex-wrap gap-1">
                                {emp.skillSet.map((skill: string) => (
                                  <Badge 
                                    key={skill} 
                                    variant="outline" 
                                    className={cn(
                                      "text-xs",
                                      theme === 'light'
                                        ? 'bg-gray-50 text-gray-700 border-gray-300'
                                        : 'bg-gray-800/50 text-gray-300 border-gray-600'
                                    )}
                                  >
                                    {skill}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}

            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-3"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-[#86BC25] to-[#00A3A3] rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className={cn(
                  "rounded-lg p-4",
                  theme === 'light'
                    ? 'bg-gray-100 text-gray-900'
                    : 'bg-gray-800/50 text-white'
                )}>
                  <div className="flex gap-1">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 0.8, delay: 0 }}
                      className={cn(
                        "w-2 h-2 rounded-full",
                        theme === 'light' ? 'bg-[#86BC25]' : 'bg-[#00A3A3]'
                      )}
                    />
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 0.8, delay: 0.2 }}
                      className={cn(
                        "w-2 h-2 rounded-full",
                        theme === 'light' ? 'bg-[#86BC25]' : 'bg-[#00A3A3]'
                      )}
                    />
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 0.8, delay: 0.4 }}
                      className={cn(
                        "w-2 h-2 rounded-full",
                        theme === 'light' ? 'bg-[#86BC25]' : 'bg-[#00A3A3]'
                      )}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className={cn(
          "p-4 border-t",
          theme === 'light' ? 'border-gray-200' : 'border-gray-800'
        )}>
          <div className="flex gap-3">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask something like 'Show active analysts with Python skills'"
              className={cn(
                "flex-1 placeholder:text-gray-500",
                theme === 'light'
                  ? "bg-gray-50 border-gray-200 text-gray-900"
                  : "bg-gray-800/50 border-gray-700 text-white"
              )}
            />
            <Button 
              onClick={handleSend}
              className={cn(
                theme === 'light'
                  ? "bg-[#86BC25] hover:bg-[#76a820] text-white"
                  : "bg-[#00A3A3] hover:bg-[#008a8a] text-white"
              )}
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          
          {/* Quick Actions */}
          <div className="flex flex-wrap gap-2 mt-3">
            <Badge 
              onClick={() => setInput('Show active analysts with Python skills')}
              className={cn(
                "cursor-pointer",
                theme === 'light'
                  ? 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
                  : 'bg-gray-800/50 text-gray-300 border-gray-700 hover:bg-gray-700'
              )}
            >
              <Sparkles className="w-3 h-3 mr-1" />
              Analysts with Python
            </Badge>
            <Badge 
              onClick={() => setInput('How many employees are on the bench?')}
              className={cn(
                "cursor-pointer",
                theme === 'light'
                  ? 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
                  : 'bg-gray-800/50 text-gray-300 border-gray-700 hover:bg-gray-700'
              )}
            >
              <Sparkles className="w-3 h-3 mr-1" />
              Bench count
            </Badge>
            <Badge 
              onClick={() => setInput('Show employees with Power BI skills')}
              className={cn(
                "cursor-pointer",
                theme === 'light'
                  ? 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
                  : 'bg-gray-800/50 text-gray-300 border-gray-700 hover:bg-gray-700'
              )}
            >
              <Sparkles className="w-3 h-3 mr-1" />
              Power BI experts
            </Badge>
          </div>
        </div>
      </Card>
    </div>
  );
}
