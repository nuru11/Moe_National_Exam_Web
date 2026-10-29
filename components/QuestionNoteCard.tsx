'use client';

import { Box, Chip, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { InfoOutlined } from '@mui/icons-material';
import Image from 'next/image';
import LatexRenderer from '@/components/LatexRenderer';
import { QuestionResponse } from '@/lib/types';

export default function QuestionNoteCard({ question }: { question: QuestionResponse }) {
    const noteText = question.instruction?.trim() ?? '';
    const noteImage = question.instructionImage?.trim() ?? '';
    const hasText = noteText.length > 0;
    const hasImage = noteImage.length > 0;

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2.5 }}>
                <Chip
                    label="Direction"
                    color="secondary"
                    sx={{ fontWeight: 700, px: 1 }}
                />
            </Box>
            <Box
                sx={{
                    p: 2,
                    borderRadius: 3,
                    bgcolor: (theme) => alpha(theme.palette.secondary.main, 0.08),
                    border: '1px solid',
                    borderColor: (theme) => alpha(theme.palette.secondary.main, 0.3),
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                    <InfoOutlined color="secondary" sx={{ mt: 0.25 }} />
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                        {hasText && (
                            <Typography
                                variant="body1"
                                sx={{ lineHeight: 1.5, color: 'text.primary' }}
                            >
                                <LatexRenderer content={noteText} />
                            </Typography>
                        )}
                        {hasImage && (
                            <Box
                                sx={{
                                    mt: hasText ? 2 : 0,
                                    position: 'relative',
                                    width: '100%',
                                    height: 300,
                                }}
                            >
                                <Image
                                    src={noteImage}
                                    alt="Direction"
                                    fill
                                    style={{ objectFit: 'contain' }}
                                />
                            </Box>
                        )}
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
